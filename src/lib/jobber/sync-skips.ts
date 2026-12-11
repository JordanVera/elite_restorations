export type SyncSkip = { id: string; reason: string };

export function parseSyncSkips(value: unknown): SyncSkip[] {
  if (!Array.isArray(value)) return [];
  const skips: SyncSkip[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const id = "id" in item && typeof item.id === "string" ? item.id : "";
    const reason = "reason" in item && typeof item.reason === "string" ? item.reason : "";
    if (!id && !reason) continue;
    skips.push({ id: id || "quote", reason: reason || "Skipped." });
  }
  return skips;
}

export function syncSkipSummary(skipped: number, skips: SyncSkip[]): string {
  const sample = skips
    .slice(0, 8)
    .map((item) => `${item.id}: ${item.reason}`)
    .join(" | ");
  const lead = `${skipped} quote${skipped === 1 ? "" : "s"} skipped.`;
  return (sample ? `${lead} ${sample}` : lead).slice(0, 500);
}
