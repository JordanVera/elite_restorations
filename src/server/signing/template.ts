import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

const TEMPLATE = path.join(process.cwd(), "private/templates/representation-agreement.pdf");

let cached: Uint8Array | null = null;

export async function readRepresentationTemplate(): Promise<Uint8Array | null> {
  if (cached) return cached;
  try {
    cached = new Uint8Array(await readFile(TEMPLATE));
    return cached;
  } catch (error) {
    console.error("[signing] template missing", error instanceof Error ? error.message : "error");
    return null;
  }
}
