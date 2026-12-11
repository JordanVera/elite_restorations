export default function PortalLoading() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6" aria-busy="true" aria-live="polite">
      <div className="h-8 w-48 animate-pulse rounded bg-surface-2" />
      <div className="mt-4 h-4 w-full max-w-md animate-pulse rounded bg-surface-2" />
      <div className="mt-8 h-28 animate-pulse rounded-[12px] bg-white" />
    </main>
  );
}
