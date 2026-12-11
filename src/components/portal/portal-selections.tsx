'use client';

import { PartyPopper } from 'lucide-react';
import { useState } from 'react';

import { Notice } from '@/components/admin/ui';
import type { UploadConfig } from '@/components/portal/attachment-field';
import { SelectionCard } from '@/components/portal/selection-card';
import { portalCopy, type PortalLocale } from '@/lib/selections/portal-copy';
import { customerCanEdit, progress, type SelectionStatus } from '@/lib/selections/status';
import type { CustomerItem } from '@/server/portal/customer';

export function PortalSelections({
  token,
  locale,
  items,
  uploads,
}: {
  token: string;
  locale: PortalLocale;
  items: CustomerItem[];
  uploads: UploadConfig;
}) {
  const [overrides, setOverrides] = useState<Record<string, SelectionStatus>>({});
  const [prevItems, setPrevItems] = useState(items);
  if (items !== prevItems) {
    setPrevItems(items);
    setOverrides({});
  }

  const copy = portalCopy(locale);
  const statuses = items.map((item) => overrides[item.id] ?? item.selection.status);
  const { done, total, percent } = progress(
    statuses,
    items.map((item) => item.required),
  );
  const allDone = items.length > 0 && (total === 0 || done === total);
  const [firstOpen] = useState(() => items.find((item) => customerCanEdit(item.selection.status))?.id);

  if (!items.length) {
    return (
      <Notice className="mt-8" title={copy.selections.emptyTitle}>
        {copy.selections.emptyBody}
      </Notice>
    );
  }

  return (
    <section className="mt-8" aria-labelledby="selections-heading">
      <div className="sticky top-0 z-10 -mx-4 border-b border-border bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-[12px] sm:border sm:px-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="selections-heading" className="font-semibold">
            {copy.selections.heading}
          </h2>
          <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
            {total === 0 ? copy.selections.optionalOnly : copy.selections.completed(done, total)}
          </p>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          aria-label={total === 0 ? copy.selections.optionalOnly : copy.selections.progress(done, total)}
        >
          <div className="h-full rounded-full bg-emerald-600 transition-[width] duration-500" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {allDone ? (
        <Notice tone="success" className="mt-4" title={copy.selections.allDoneTitle}>
          <span className="inline-flex items-center gap-1.5">
            <PartyPopper className="size-4" aria-hidden /> {copy.selections.allDoneBody}
          </span>
        </Notice>
      ) : null}

      <ol className="mt-4 grid gap-3">
        {items.map((item, index) => (
          <SelectionCard
            key={item.id}
            token={token}
            locale={locale}
            item={item}
            index={index}
            uploads={uploads}
            defaultOpen={item.id === firstOpen}
            onStatus={(id, status) => setOverrides((o) => ({ ...o, [id]: status }))}
          />
        ))}
      </ol>
    </section>
  );
}
