'use client';

import { Download, Eye, FileText, LoaderCircle, Pencil, RefreshCw, Trash2, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useId, useState } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Badge, Button, Card, CardHeader, EmptyState, Field, Notice, SelectInput, TextArea, TextInput } from '@/components/admin/ui';
import { formatDate } from '@/lib/activity-labels';
import {
  DOCUMENT_ACCEPT,
  DOCUMENT_CATEGORY_LABELS,
  PORTAL_DOCUMENT_CATEGORIES,
  describeDocumentFile,
  type PortalDocumentCategory,
  type PortalDriveSyncStatus,
} from '@/lib/portal/documents';
import { formatBytes } from '@/lib/selections/uploads';
import { cn } from '@/lib/utils';

export type AdminDocumentItem = {
  id: string;
  category: PortalDocumentCategory;
  title: string;
  notes: string | null;
  customerVisible: boolean;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string | null;
  driveWebViewLink: string | null;
  driveSyncStatus: PortalDriveSyncStatus;
  driveSyncedAt: string | null;
  driveError: string | null;
  createdAt: string;
  updatedAt: string;
};

const labels = DOCUMENT_CATEGORY_LABELS.en;

function driveHref(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    if (url.hostname !== 'drive.google.com' && url.hostname !== 'docs.google.com') return null;
    return url.toString();
  } catch {
    return null;
  }
}

async function readResult(response: Response): Promise<{ ok: true; document?: AdminDocumentItem } | { ok: false; message: string }> {
  const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; document?: AdminDocumentItem } | null;
  if (!response.ok || !data?.ok) return { ok: false, message: data?.message || 'Something went wrong. Try again.' };
  return { ok: true, document: data.document };
}

export function PortalDocumentsPanel({
  portalId,
  canManage,
  documents: initial,
}: {
  portalId: string;
  canManage: boolean;
  documents: AdminDocumentItem[];
}) {
  const router = useRouter();
  const formId = useId();
  const serverKey = initial.map((item) => `${item.id}:${item.updatedAt}:${item.driveSyncStatus}:${item.customerVisible}:${item.title}`).join('|');
  const [documents, setDocuments] = useState(initial);
  const [seenKey, setSeenKey] = useState(serverKey);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PortalDocumentCategory>('CONTRACT');
  const [notes, setNotes] = useState('');
  const [visible, setVisible] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AdminDocumentItem | null>(null);
  if (seenKey !== serverKey) {
    setSeenKey(serverKey);
    setDocuments(initial);
  }

  const base = `/api/admin/portals/${portalId}/documents`;

  function chooseFile(next: File | null) {
    setFile(next);
    if (next && !title.trim()) setTitle(next.name.replace(/\.[A-Za-z0-9]+$/, '').replace(/[_-]+/g, ' ').trim());
  }

  async function upload(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    if (!file) {
      setMessage({ ok: false, text: 'Choose a PDF or image to upload.' });
      return;
    }
    const problem = describeDocumentFile(file);
    if (problem) {
      setMessage({ ok: false, text: problem });
      return;
    }
    if (!title.trim()) {
      setMessage({ ok: false, text: 'Add a document title.' });
      return;
    }
    const body = new FormData();
    body.set('file', file);
    body.set('title', title.trim());
    body.set('category', category);
    body.set('notes', notes);
    body.set('customerVisible', visible ? 'true' : 'false');
    setUploading(true);
    try {
      const result = await readResult(await fetch(base, { method: 'POST', body }));
      if (!result.ok || !result.document) {
        setMessage({ ok: false, text: result.ok ? 'The file could not be saved.' : result.message });
        return;
      }
      const saved = result.document;
      setDocuments((current) => [saved, ...current.filter((item) => item.id !== saved.id)]);
      setFile(null);
      setTitle('');
      setNotes('');
      setVisible(true);
      setCategory('CONTRACT');
      const driveNote =
        saved.driveSyncStatus === 'FAILED'
          ? ' Google Drive backup failed. Use Retry backup.'
          : saved.driveSyncStatus === 'SYNCED'
            ? ' Google Drive backup is saved.'
            : '';
      setMessage({ ok: true, text: `Document saved. The customer is not emailed.${driveNote}` });
      router.refresh();
    } catch {
      setMessage({ ok: false, text: 'The upload was interrupted. Try again.' });
    } finally {
      setUploading(false);
    }
  }

  async function patch(id: string, body: BodyInit, contentType?: string) {
    setBusyId(id);
    setMessage(null);
    try {
      const result = await readResult(
        await fetch(`${base}/${id}`, {
          method: 'PATCH',
          body,
          headers: contentType ? { 'Content-Type': contentType } : undefined,
        }),
      );
      if (!result.ok || !result.document) {
        setMessage({ ok: false, text: result.ok ? 'The document could not be updated.' : result.message });
        return;
      }
      setDocuments((current) => current.map((item) => (item.id === id ? result.document! : item)));
      setEditing(null);
      router.refresh();
    } catch {
      setMessage({ ok: false, text: 'The update was interrupted. Try again.' });
    } finally {
      setBusyId(null);
    }
  }

  async function toggleVisible(item: AdminDocumentItem) {
    await patch(item.id, JSON.stringify({ customerVisible: !item.customerVisible }), 'application/json');
  }

  async function retryDrive(id: string) {
    setBusyId(id);
    setMessage(null);
    try {
      const result = await readResult(await fetch(`${base}/${id}/retry-drive`, { method: 'POST' }));
      if (!result.ok || !result.document) {
        setMessage({ ok: false, text: result.ok ? 'Drive backup could not be retried.' : result.message });
        return;
      }
      setDocuments((current) => current.map((item) => (item.id === id ? result.document! : item)));
      router.refresh();
    } catch {
      setMessage({ ok: false, text: 'Drive backup could not be retried.' });
    } finally {
      setBusyId(null);
    }
  }

  async function remove(item: AdminDocumentItem) {
    setPendingDelete(null);
    setBusyId(item.id);
    setMessage(null);
    try {
      const result = await readResult(await fetch(`${base}/${item.id}`, { method: 'DELETE' }));
      if (!result.ok) {
        setMessage({ ok: false, text: result.message });
        return;
      }
      setDocuments((current) => current.filter((row) => row.id !== item.id));
      router.refresh();
    } catch {
      setMessage({ ok: false, text: 'The document could not be deleted.' });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Card id="documents">
      <CardHeader
        title="Documents"
        description="Contracts, warranties, permits, and other project files. Customer-visible files appear on the portal. Uploading does not email or text the customer."
      />
      {canManage ? (
        <form onSubmit={upload} className="grid gap-4 border-b border-border p-5">
          <label
            htmlFor={`${formId}-file`}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragOver(false);
              chooseFile(event.dataTransfer.files?.[0] ?? null);
            }}
            className={cn(
              'flex cursor-pointer flex-col items-center justify-center rounded-[12px] border border-dashed px-4 py-6 text-center',
              dragOver ? 'border-foreground bg-surface-2' : 'border-input bg-white',
            )}
          >
            <Upload className="mb-2 size-5 text-muted-foreground" aria-hidden />
            <span className="text-sm font-medium">{file ? file.name : 'Choose a PDF or image, or drop it here'}</span>
            <span className="mt-1 text-[0.8rem] text-muted-foreground">PDF, JPG, PNG, or WebP. 25 MB maximum.</span>
            <input
              id={`${formId}-file`}
              type="file"
              accept={DOCUMENT_ACCEPT}
              className="sr-only"
              onChange={(event) => chooseFile(event.target.files?.[0] ?? null)}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Document title" htmlFor={`${formId}-title`}>
              <TextInput id={`${formId}-title`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required />
            </Field>
            <Field label="Category" htmlFor={`${formId}-category`}>
              <SelectInput
                id={`${formId}-category`}
                value={category}
                onChange={(event) => setCategory(event.target.value as PortalDocumentCategory)}
              >
                {PORTAL_DOCUMENT_CATEGORIES.map((value) => (
                  <option key={value} value={value}>
                    {labels[value]}
                  </option>
                ))}
              </SelectInput>
            </Field>
          </div>
          <Field label="Internal note" htmlFor={`${formId}-notes`} hint="Staff only. The customer never sees this.">
            <TextArea id={`${formId}-notes`} value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={2000} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} className="size-4 accent-foreground" />
            Visible to customer
          </label>
          <div>
            <Button type="submit" disabled={uploading}>
              {uploading ? <LoaderCircle className="animate-spin" /> : <Upload />}
              {uploading ? 'Uploading' : 'Upload document'}
            </Button>
          </div>
        </form>
      ) : null}
      {message ? (
        <div className="px-5 pt-4">
          <Notice tone={message.ok ? 'success' : 'danger'}>{message.text}</Notice>
        </div>
      ) : null}
      {documents.length === 0 ? (
        <EmptyState icon={<FileText />} title="No documents yet" description="Upload a contract, warranty, permit, or other project file." />
      ) : (
        <ul className="divide-y divide-border">
          {documents.map((item) => {
            const href = driveHref(item.driveWebViewLink);
            const busy = busyId === item.id;
            return (
              <li key={item.id} className="grid gap-3 px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 text-[0.8rem] text-muted-foreground">
                      {formatBytes(item.sizeBytes)} · {formatDate(new Date(item.createdAt))}
                      {item.uploadedBy ? ` · ${item.uploadedBy}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone="info">{labels[item.category]}</Badge>
                    {canManage ? (
                      <button type="button" onClick={() => toggleVisible(item)} disabled={busy} className="rounded-full">
                        <Badge tone={item.customerVisible ? 'success' : 'neutral'}>
                          {item.customerVisible ? 'Customer visible' : 'Internal only'}
                        </Badge>
                      </button>
                    ) : (
                      <Badge tone={item.customerVisible ? 'success' : 'neutral'}>
                        {item.customerVisible ? 'Customer visible' : 'Internal only'}
                      </Badge>
                    )}
                    <DriveStatus item={item} href={href} busy={busy} canManage={canManage} onRetry={() => retryDrive(item.id)} />
                  </div>
                </div>
                {item.notes ? <p className="text-sm text-muted-foreground">{item.notes}</p> : null}
                {item.driveSyncStatus === 'FAILED' && item.driveError ? (
                  <p className="text-[0.8rem] text-red-800">{item.driveError}</p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`${base}/${item.id}/download?inline=1`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-input bg-white px-3 text-[0.8rem] font-medium hover:bg-surface-2"
                  >
                    <Eye className="size-4" /> View
                  </a>
                  <a
                    href={`${base}/${item.id}/download`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-input bg-white px-3 text-[0.8rem] font-medium hover:bg-surface-2"
                  >
                    <Download className="size-4" /> Download
                  </a>
                  {canManage ? (
                    <>
                      <Button size="sm" variant="secondary" onClick={() => setEditing(editing === item.id ? null : item.id)} disabled={busy}>
                        <Pencil /> Edit / Replace file
                      </Button>
                      <Button size="sm" variant="danger-outline" onClick={() => setPendingDelete(item)} disabled={busy}>
                        <Trash2 /> Delete
                      </Button>
                    </>
                  ) : null}
                </div>
                {editing === item.id ? <EditForm item={item} busy={busy} onSave={(body) => patch(item.id, body)} /> : null}
              </li>
            );
          })}
        </ul>
      )}
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        title="Delete this document?"
        description={
          pendingDelete
            ? `“${pendingDelete.title}” will be removed from the portal and from private storage. The Google Drive copy, if any, is left in place.`
            : ''
        }
        confirmLabel="Delete document"
        danger
        onConfirm={() => {
          if (pendingDelete) void remove(pendingDelete);
        }}
      />
    </Card>
  );
}

function DriveStatus({
  item,
  href,
  busy,
  canManage,
  onRetry,
}: {
  item: AdminDocumentItem;
  href: string | null;
  busy: boolean;
  canManage: boolean;
  onRetry: () => void;
}) {
  if (item.driveSyncStatus === 'SYNCED') {
    return href ? (
      <a href={href} target="_blank" rel="noreferrer" aria-label="Synced. Open in Google Drive">
        <Badge tone="success">Synced</Badge>
      </a>
    ) : (
      <Badge tone="success">Synced</Badge>
    );
  }
  if (item.driveSyncStatus === 'FAILED') {
    return (
      <span className="inline-flex items-center gap-1.5">
        <Badge tone="danger">Failed</Badge>
        {canManage ? (
          <Button size="sm" variant="secondary" onClick={onRetry} disabled={busy}>
            {busy ? <LoaderCircle className="animate-spin" /> : <RefreshCw />} Retry backup
          </Button>
        ) : null}
      </span>
    );
  }
  if (item.driveSyncStatus === 'PENDING') return <Badge tone="warning">Backup pending</Badge>;
  return <Badge>Drive not configured</Badge>;
}

function EditForm({
  item,
  busy,
  onSave,
}: {
  item: AdminDocumentItem;
  busy: boolean;
  onSave: (body: FormData) => void;
}) {
  const formId = useId();
  const [title, setTitle] = useState(item.title);
  const [category, setCategory] = useState(item.category);
  const [notes, setNotes] = useState(item.notes ?? '');
  const [visible, setVisible] = useState(item.customerVisible);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="grid gap-3 rounded-[10px] bg-surface-2/60 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (file) {
          const problem = describeDocumentFile(file);
          if (problem) {
            setError(problem);
            return;
          }
        }
        setError(null);
        const body = new FormData();
        body.set('title', title.trim());
        body.set('category', category);
        body.set('notes', notes);
        body.set('customerVisible', visible ? 'true' : 'false');
        if (file) body.set('file', file);
        onSave(body);
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Document title" htmlFor={`${formId}-title`}>
          <TextInput id={`${formId}-title`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required />
        </Field>
        <Field label="Category" htmlFor={`${formId}-category`}>
          <SelectInput id={`${formId}-category`} value={category} onChange={(event) => setCategory(event.target.value as PortalDocumentCategory)}>
            {PORTAL_DOCUMENT_CATEGORIES.map((value) => (
              <option key={value} value={value}>
                {labels[value]}
              </option>
            ))}
          </SelectInput>
        </Field>
      </div>
      <Field label="Internal note" htmlFor={`${formId}-notes`}>
        <TextArea id={`${formId}-notes`} value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={2000} />
      </Field>
      <Field label="Replace file" htmlFor={`${formId}-file`} hint="Leave empty to keep the current file.">
        <input id={`${formId}-file`} type="file" accept={DOCUMENT_ACCEPT} onChange={(event) => setFile(event.target.files?.[0] ?? null)} className="text-sm" />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} className="size-4 accent-foreground" />
        Visible to customer
      </label>
      {error ? <p className="text-[0.8rem] text-red-800">{error}</p> : null}
      <div>
        <Button type="submit" size="sm" disabled={busy || !title.trim()}>
          {busy ? <LoaderCircle className="animate-spin" /> : null}
          Save changes
        </Button>
      </div>
    </form>
  );
}
