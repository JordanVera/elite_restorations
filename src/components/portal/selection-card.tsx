'use client';

import { CalendarDays, Check, ChevronDown, ExternalLink, Loader2, Plus, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Badge, Button, Field, Notice, TextArea, TextInput } from '@/components/admin/ui';
import { AttachmentField, type UploadConfig } from '@/components/portal/attachment-field';
import { ResourceChips } from '@/components/portal/resource-cards';
import { MAX_NOTES, MAX_PRODUCT_URLS, SELECTION_FIELDS, TEXT_FIELD_KEYS, type TextFieldKey } from '@/lib/selections/fields';
import { portalCopy, type PortalLocale } from '@/lib/selections/portal-copy';
import { customerCanEdit, statusTone, type SelectionStatus } from '@/lib/selections/status';
import { cn } from '@/lib/utils';
import { saveSelectionAction } from '@/server/portal/customer-actions';
import type { CustomerAttachment, CustomerItem, CustomerSelection } from '@/server/portal/customer';

type FormValues = Record<TextFieldKey, string> & { productUrls: string[]; notes: string };

function formFrom(sel: CustomerSelection): FormValues {
  const values = { productUrls: sel.productUrls.length ? [...sel.productUrls] : [''], notes: sel.notes ?? '' } as FormValues;
  for (const key of TEXT_FIELD_KEYS) values[key] = sel[key] ?? '';
  return values;
}

function sameForm(a: FormValues, b: FormValues): boolean {
  const urls = (v: FormValues) => v.productUrls.map((u) => u.trim()).filter(Boolean).join('\n');
  return TEXT_FIELD_KEYS.every((key) => a[key].trim() === b[key].trim()) && a.notes.trim() === b.notes.trim() && urls(a) === urls(b);
}

function formatDue(date: string, locale: PortalLocale): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(locale === 'es' ? 'es-US' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function formatAllowance(cents: number, locale: PortalLocale): string {
  return new Intl.NumberFormat(locale === 'es' ? 'es-US' : 'en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}

export function SelectionCard({
  token,
  locale,
  item,
  index,
  uploads,
  defaultOpen,
  onStatus,
}: {
  token: string;
  locale: PortalLocale;
  item: CustomerItem;
  index: number;
  uploads: UploadConfig;
  defaultOpen: boolean;
  onStatus: (id: string, status: SelectionStatus) => void;
}) {
  const router = useRouter();
  const formId = useId();
  const [open, setOpen] = useState(defaultOpen);
  const [sel, setSel] = useState(item.selection);
  const [prevSelection, setPrevSelection] = useState(item.selection);
  const [saved, setSaved] = useState(() => formFrom(item.selection));
  const [form, setForm] = useState(saved);
  const [pending, setPending] = useState<'draft' | 'submit' | null>(null);
  const [notice, setNotice] = useState<{ tone: 'success' | 'danger'; text: string; conflict?: boolean } | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [autoState, setAutoState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const saveLock = useRef(false);
  const copy = portalCopy(locale);

  const dirty = !sameForm(form, saved);

  // Fresh server data replaces local state unless the customer has unsaved typing.
  if (item.selection !== prevSelection) {
    setPrevSelection(item.selection);
    setSel(item.selection);
    if (!dirty) {
      const next = formFrom(item.selection);
      setSaved(next);
      setForm(next);
    }
  }

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const editable = customerCanEdit(sel.status);
  const enabled = new Set<string>(item.enabledFields);
  const textFields = SELECTION_FIELDS.filter(
    (f) => TEXT_FIELD_KEYS.includes(f.key as TextFieldKey) && enabled.has(f.key) && (editable || form[f.key as TextFieldKey].trim()),
  );

  function set<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setNotice(null);
  }

  async function save(intent: 'draft' | 'submit', auto = false) {
    if (saveLock.current) return;
    saveLock.current = true;
    if (!auto) {
      setConfirming(false);
      setPending(intent);
      setNotice(null);
    } else setAutoState('saving');
    try {
      const values = { ...form, productUrls: form.productUrls.filter((u) => u.trim()) };
      const result = await saveSelectionAction(token, item.id, values, sel.version, intent);
      if (result.ok && result.status && result.version !== undefined) {
        setSel((s) => ({ ...s, status: result.status!, version: result.version!, feedback: result.status === 'CHANGES_REQUESTED' ? s.feedback : null }));
        setSaved(form);
        onStatus(item.id, result.status);
        if (auto) setAutoState('saved');
        else {
          setNotice({ tone: 'success', text: result.message });
          router.refresh();
        }
      } else if (!auto || result.conflict) {
        setAutoState('idle');
        setNotice({ tone: 'danger', text: result.message, conflict: result.conflict });
      } else setAutoState('idle');
    } catch {
      setAutoState('idle');
      setNotice({ tone: 'danger', text: copy.card.saveFailed });
    } finally {
      saveLock.current = false;
      if (!auto) setPending(null);
    }
  }

  const formKey = JSON.stringify(form);
  useEffect(() => {
    if (!customerCanEdit(sel.status) || !dirty || confirming || pending) return;
    const handle = window.setTimeout(() => {
      void save('draft', true);
    }, 1200);
    return () => window.clearTimeout(handle);
    // save reads the latest form via closure; formKey is the trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formKey, confirming, pending, sel.status]);

  const meta = [item.area, item.categoryName].filter(Boolean).join(' · ');
  const message = sel.status === 'SUBMITTED' ? copy.statusMessage.SUBMITTED : sel.status === 'APPROVED' ? copy.statusMessage.APPROVED : null;

  return (
    <li className="overflow-hidden rounded-[12px] border border-border bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={formId}
        className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5"
      >
        <span
          className={cn(
            'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[0.8rem] font-semibold',
            sel.status === 'APPROVED' || sel.status === 'SUBMITTED' ? 'bg-emerald-600 text-white' : 'bg-surface-2 text-foreground/70',
          )}
          aria-hidden
        >
          {sel.status === 'APPROVED' || sel.status === 'SUBMITTED' ? <Check className="size-4" /> : index + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold">{item.title}</span>
            {!item.required ? <span className="text-xs text-muted-foreground">{copy.card.optional}</span> : null}
          </span>
          {meta ? <span className="mt-0.5 block text-sm text-muted-foreground">{meta}</span> : null}
          <span className="mt-2 flex flex-wrap items-center gap-2">
            <Badge tone={statusTone(sel.status)}>{copy.status[sel.status]}</Badge>
            {item.dueDate && editable ? (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" aria-hidden /> {copy.card.chooseBy(formatDue(item.dueDate, locale))}
              </span>
            ) : null}
          </span>
        </span>
        <ChevronDown className={cn('mt-1 size-5 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
      </button>

      <div id={formId} hidden={!open} className="border-t border-border px-4 pt-4 pb-5 sm:px-5">
        {sel.feedback && sel.status === 'CHANGES_REQUESTED' ? (
          <Notice tone="warning" title={copy.card.changesTitle} className="mb-4">
            <p className="whitespace-pre-line">{sel.feedback}</p>
          </Notice>
        ) : null}

        {item.instructions ? <p className="text-sm leading-relaxed whitespace-pre-line">{item.instructions}</p> : null}
        {item.customerGuidance ? <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">{item.customerGuidance}</p> : null}

        {item.quantity !== null || item.allowanceCents !== null ? (
          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {item.quantity !== null ? (
              <div className="flex gap-1.5">
                <dt className="text-muted-foreground">{copy.card.quantity}</dt>
                <dd className="font-medium">
                  {item.quantity.toLocaleString(locale === 'es' ? 'es-US' : 'en-US')} {item.unit ?? ''}
                </dd>
              </div>
            ) : null}
            {item.allowanceCents !== null ? (
              <div className="flex gap-1.5">
                <dt className="text-muted-foreground">{copy.card.allowance}</dt>
                <dd className="font-medium">{formatAllowance(item.allowanceCents, locale)}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {item.preferredOptions.length ? (
          <div className="mt-3">
            <p className="text-[0.8rem] font-medium">{copy.card.ideas}</p>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {item.preferredOptions.map((option) => (
                <li key={option} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs">
                  {option}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {item.resources.length ? <ResourceChips resources={item.resources} /> : null}

        {message ? (
          <Notice tone={sel.status === 'APPROVED' ? 'success' : 'info'} className="mt-4">
            {message}
          </Notice>
        ) : null}

        <form
          className="mt-5 grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setConfirming(true);
          }}
        >
          {textFields.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {textFields.map((field) => {
                const key = field.key as TextFieldKey;
                return (
                  <Field key={key} label={copy.fields[key].label} htmlFor={`${formId}-${key}`}>
                    {editable ? (
                      <TextInput
                        id={`${formId}-${key}`}
                        value={form[key]}
                        maxLength={field.max}
                        placeholder={copy.fields[key].placeholder}
                        onChange={(e) => set(key, e.target.value)}
                        autoComplete="off"
                      />
                    ) : (
                      <p id={`${formId}-${key}`} className="text-sm">
                        {form[key]}
                      </p>
                    )}
                  </Field>
                );
              })}
            </div>
          ) : null}

          {enabled.has('productUrls') && (editable || saved.productUrls.some(Boolean)) ? (
            <div className="grid gap-2">
              <span className="text-[0.8rem] font-medium">{copy.card.productLinks}</span>
              {editable ? (
                <>
                  {form.productUrls.map((url, i) => (
                    <div key={i} className="flex gap-2">
                      <TextInput
                        type="url"
                        inputMode="url"
                        value={url}
                        maxLength={500}
                        placeholder="https://"
                        aria-label={copy.card.productLink(i + 1)}
                        onChange={(e) => set('productUrls', form.productUrls.map((u, j) => (j === i ? e.target.value : u)))}
                      />
                      {form.productUrls.length > 1 ? (
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={copy.card.removeLink(i + 1)}
                          onClick={() => set('productUrls', form.productUrls.filter((_, j) => j !== i))}
                        >
                          <X />
                        </Button>
                      ) : null}
                    </div>
                  ))}
                  {form.productUrls.length < MAX_PRODUCT_URLS ? (
                    <Button variant="ghost" size="sm" className="justify-self-start" onClick={() => set('productUrls', [...form.productUrls, ''])}>
                      <Plus /> {copy.card.addLink}
                    </Button>
                  ) : null}
                </>
              ) : (
                <ul className="grid gap-1 text-sm">
                  {saved.productUrls.filter(Boolean).map((url) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1 break-all underline">
                        {url} <ExternalLink className="size-3.5 shrink-0" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}

          {editable || form.notes.trim() ? (
            <Field label={copy.card.notes} htmlFor={`${formId}-notes`} hint={editable ? copy.card.notesHint : undefined}>
              {editable ? (
                <TextArea id={`${formId}-notes`} value={form.notes} maxLength={MAX_NOTES} onChange={(e) => set('notes', e.target.value)} />
              ) : (
                <p id={`${formId}-notes`} className="text-sm whitespace-pre-line">
                  {form.notes}
                </p>
              )}
            </Field>
          ) : null}

          {enabled.has('attachments') && (editable || sel.attachments.length) ? (
            <AttachmentField
              token={token}
              requirementId={item.id}
              locale={locale}
              uploads={uploads}
              attachments={sel.attachments}
              editable={editable}
              onChange={(next: CustomerAttachment[]) => setSel((s) => ({ ...s, attachments: next }))}
            />
          ) : null}

          {notice ? (
            <Notice tone={notice.tone}>
              {notice.text}
              {notice.conflict ? (
                <button type="button" className="ml-2 font-medium underline" onClick={() => window.location.reload()}>
                  {copy.card.reload}
                </button>
              ) : null}
            </Notice>
          ) : null}

          {editable ? (
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
              {autoState === 'saving' ? <span className="text-xs text-muted-foreground sm:mr-auto">{copy.card.saving}</span> : null}
              {autoState === 'saved' && !dirty ? <span className="text-xs text-muted-foreground sm:mr-auto">{copy.card.autosaved}</span> : null}
              {dirty && autoState !== 'saving' ? <span className="text-xs text-muted-foreground sm:mr-auto">{copy.card.unsaved}</span> : null}
              <Button variant="secondary" size="lg" className="portal-no-print sm:h-10 sm:text-sm" disabled={pending !== null} onClick={() => save('draft')}>
                {pending === 'draft' ? <Loader2 className="animate-spin" /> : null}
                {copy.card.saveDraft}
              </Button>
              <Button type="submit" size="lg" className="portal-no-print sm:h-10 sm:text-sm" disabled={pending !== null}>
                {pending === 'submit' ? <Loader2 className="animate-spin" /> : null}
                {pending === 'submit' ? copy.card.submitting : copy.card.submit}
              </Button>
            </div>
          ) : null}
        </form>
      </div>

      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={copy.card.confirmTitle(item.title)}
        description={copy.card.confirmBody}
        confirmLabel={copy.card.confirm}
        onConfirm={() => save('submit')}
      />
    </li>
  );
}
