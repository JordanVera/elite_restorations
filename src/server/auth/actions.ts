"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { logActivity } from "@/server/activity";
import { dummyPasswordHash, verifyPassword } from "@/server/auth/password";
import { LOGIN_WINDOW_MS, loginBackoffMs, loginKeys, safeAdminRedirect } from "@/server/auth/policy";
import { createAdminSession, destroyAdminSession, getAdmin, requestMeta } from "@/server/auth/session";
import { databaseConfigured, db } from "@/server/db/client";

export type LoginState = { error?: string; email?: string };

const loginSchema = z.object({
  email: z.email().max(254).transform((value) => value.trim().toLowerCase()),
  password: z.string().min(1).max(256),
  next: z.string().max(500).optional(),
});

const GENERIC_ERROR = "That email and password combination is not valid.";

export async function loginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  if (!databaseConfigured()) return { error: "The admin database is not configured yet." };

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next") ?? undefined,
  });
  const typedEmail = String(formData.get("email") ?? "").slice(0, 254);
  if (!parsed.success) return { error: GENERIC_ERROR, email: typedEmail };

  const { email, password, next } = parsed.data;
  const { ip } = await requestMeta();
  const key = loginKeys(ip, email)[0];
  const since = new Date(Date.now() - LOGIN_WINDOW_MS);

  const outcome = await db().$transaction(
    async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`login:${key}`}), 0)`;
      const failures = await tx.loginAttempt.count({ where: { key, success: false, createdAt: { gte: since } } });
      const waitMs = loginBackoffMs(failures);
      if (waitMs > 0) return { blocked: true as const, waitMs };
      const user = await tx.adminUser.findUnique({ where: { email } });
      const ok = await verifyPassword(password, user?.passwordHash ?? (await dummyPasswordHash()));
      const success = Boolean(user && user.active && ok);
      await tx.loginAttempt.create({ data: { key, success } });
      if (!success || !user) return { blocked: false as const, success: false as const };
      await tx.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
      return { blocked: false as const, success: true as const, user };
    },
    { timeout: 20_000, maxWait: 5_000 },
  );

  if (outcome.blocked) {
    const minutes = Math.max(1, Math.ceil(outcome.waitMs / 60_000));
    return {
      error: `Too many attempts from this network for that email. Wait ${minutes} minute${minutes === 1 ? "" : "s"} and try again.`,
      email,
    };
  }
  if (!outcome.success) return { error: GENERIC_ERROR, email };
  const user = outcome.user;

  await db().loginAttempt.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } } });
  await createAdminSession(user.id);
  await logActivity({
    actorType: "ADMIN",
    actorId: user.id,
    actorName: user.name,
    action: "admin.login",
    entityType: "AdminUser",
    entityId: user.id,
  });
  redirect(safeAdminRedirect(next));
}

export async function logoutAction(): Promise<void> {
  const admin = await getAdmin();
  await destroyAdminSession();
  if (admin) {
    await logActivity({
      actorType: "ADMIN",
      actorId: admin.id,
      actorName: admin.name,
      action: "admin.logout",
      entityType: "AdminUser",
      entityId: admin.id,
    });
  }
  redirect("/admin/login");
}
