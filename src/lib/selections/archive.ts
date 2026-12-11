import type { SelectionStatus } from "@/lib/selections/status";

/**
 * Customer answers must not be hard-deleted once the selection has been
 * started, submitted, or snapshotted into a revision.
 */
export function selectionMustBeArchived(
  selection: { status: SelectionStatus; revisions: number } | null | undefined,
): boolean {
  if (!selection) return false;
  if (selection.revisions > 0) return true;
  return selection.status !== "NOT_STARTED";
}
