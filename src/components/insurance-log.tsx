'use client';

import * as React from 'react';
import {
  Camera,
  Download,
  Loader2,
  Plus,
  Share,
  Trash2,
  X,
} from 'lucide-react';

import { Field } from '@/components/form-fields';
import { LeadForm } from '@/components/lead-form';
import { LossFactRows, LossFacts } from '@/components/loss-facts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  EMPTY_COVER,
  EMPTY_LOSS,
  NIGHT_ACTIONS,
  NIGHT_SITUATIONS,
  carrySummary,
  checkedActionLabels,
  checklistProgress,
  checklistShareText,
  formatWhen,
  getClaimPacketServerSnapshot,
  getClaimPacketSnapshot,
  materialLabels,
  photosForEstimate,
  recoveryMessage,
  saveClaimPacket,
  subscribeClaimPacket,
  waterActiveForLoss,
  type CoverFields,
  type LossState,
  type NightSituation,
} from '@/lib/claim-packet';
import {
  buildInsurancePdf,
  PHOTO_SLOTS,
  photoCount,
  type LogCover,
  type PhotoSlotKey,
} from '@/lib/insurance-pdf';
import { resizeToJpeg } from '@/lib/photos-client';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

function spanishChecklist(situation: NightSituation | '', address: string) {
  const place = address.trim() ? ` en ${address.trim()}` : '';
  const lead =
    situation === 'roof'
      ? `El techo está abierto${place}.`
      : situation === 'leak'
        ? `Hay una fuga activa${place}.`
        : `Está entrando agua${place}.`;
  return `${lead} Siga esta lista en su teléfono. Llame a ${site.name} al ${site.phone.display} si los necesita esta noche. ${site.url}/es/insurance-log#first-night`;
}

function carrySummaryEs(total: number, carried: number) {
  if (total === 0) {
    return 'Todavía no hay fotos. Puede enviar lo que escribió, o agregar fotos arriba primero.';
  }
  if (carried >= total) {
    return `Las ${total} ${total === 1 ? 'foto' : 'fotos'} irán con la solicitud.`;
  }
  return `${carried} de ${total} fotos irán con la solicitud. El PDF conserva las ${total}.`;
}

const slotLabelEs: Record<string, string> = {
  wide: 'Toma amplia',
  close: 'Acercamiento del daño',
  wet: 'Materiales mojados',
};

const slotPromptEs: Record<string, string> = {
  wide: 'Párese en una puerta o una esquina y tome el cuarto completo, del piso al cielo.',
  close: 'Manchas, grietas, material faltante, o el origen del agua si se ve.',
  wet: 'Piso, drywall, aislante, muebles o pertenencias mojados.',
};

const nightActionEs: Record<string, string> = {
  shutoff: 'Si es seguro, cierre el agua en la válvula principal.',
  standing: 'No se quede en agua estancada cerca de contactos, aparatos o el tablero.',
  photograph: 'Fotografíe cada cuarto mojado antes de mover o tirar algo.',
  'stay-off': 'No se suba al techo.',
  under:
    'Mueva las pertenencias de debajo de la abertura, y recoja el goteo desde adentro si puede alcanzarlo.',
  leave: 'Deje el aislante y el material del cielo en su lugar hasta fotografiarlos.',
};

const LOG_PHOTO_EDGE = 1400;
const NOTE_LIMIT = 500;

type Slot = { blob: Blob; previewUrl: string } | null;

type RoomState = {
  id: string;
  name: string;
  note: string;
  photos: Record<PhotoSlotKey, Slot>;
};

const emptyRoom = (id: string): RoomState => ({
  id,
  name: '',
  note: '',
  photos: { wide: null, close: null, wet: null },
});

type Status =
  | { kind: 'idle' }
  | { kind: 'building' }
  | { kind: 'done'; filename: string }
  | { kind: 'error' };

type Handoff = {
  name: string;
  address: string;
  service: string;
  carrier: string;
  message: string;
  photos: { blob: Blob; name: string }[];
};

function roomSerial(id: string) {
  const match = /^room-(\d+)$/.exec(id);
  return match ? Number(match[1]) : 0;
}

function PhotoSlot({
  id,
  label,
  prompt,
  slot,
  onPick,
  onClear,
  locale = 'en',
}: {
  id: string;
  label: string;
  prompt: string;
  slot: Slot;
  onPick: (file: File) => Promise<void>;
  onClear: () => void;
  locale?: 'en' | 'es';
}) {
  const es = locale === 'es';
  const [busy, setBusy] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    setBusy(true);
    setFailed(false);
    try {
      await onPick(file);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="eyebrow text-muted-foreground">{label}</p>
      <p className="mt-2 min-h-[3.75rem] text-sm leading-relaxed text-muted-foreground">
        {prompt}
      </p>
      <div className="relative mt-3 aspect-[4/3] overflow-hidden border border-border bg-surface">
        {slot ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
            <img
              src={slot.previewUrl}
              alt={`${label} photo`}
              className="size-full object-cover"
            />
            <button
              type="button"
              onClick={onClear}
              className="absolute right-2 top-2 inline-flex size-11 items-center justify-center bg-background/90 transition-colors hover:bg-accent hover:text-white"
            >
              <X className="size-4" aria-hidden />
              <span className="sr-only">
                {es ? `Quitar la foto de ${label.toLowerCase()}` : `Remove ${label.toLowerCase()} photo`}
              </span>
            </button>
          </>
        ) : (
          <label
            htmlFor={id}
            className="flex size-full cursor-pointer flex-col items-center justify-center gap-3 text-muted-foreground transition-colors hover:text-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-accent-ink"
          >
            {busy ? (
              <Loader2 className="size-6 animate-spin" aria-hidden />
            ) : (
              <Camera className="size-6" aria-hidden />
            )}
            <span className="eyebrow">
              {busy ? (es ? 'Preparando' : 'Preparing') : es ? 'Agregar foto' : 'Add photo'}
            </span>
            <input
              id={id}
              type="file"
              accept="image/*"
              onChange={onChange}
              disabled={busy}
              className="sr-only"
            />
          </label>
        )}
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-sm text-accent-ink">
          {es
            ? 'No pudimos leer esa foto. Pruebe con un JPEG o un PNG.'
            : 'We could not read that photo. Try a JPEG or PNG.'}
        </p>
      )}
    </div>
  );
}

export function InsuranceLog({ locale = 'en' }: { locale?: 'en' | 'es' } = {}) {
  const es = locale === 'es';
  const [cover, setCover] = React.useState<CoverFields>(EMPTY_COVER);
  const [loss, setLoss] = React.useState<LossState>(EMPTY_LOSS);
  const [situation, setSituation] = React.useState<NightSituation | ''>('');
  const [checks, setChecks] = React.useState<string[]>([]);
  const [rooms, setRooms] = React.useState<RoomState[]>(() => [
    emptyRoom('room-1'),
  ]);
  const [status, setStatus] = React.useState<Status>({ kind: 'idle' });
  const [ready, setReady] = React.useState(false);
  const [shareStatus, setShareStatus] = React.useState('');
  const [handoff, setHandoff] = React.useState<Handoff | null>(null);
  const latest = React.useRef(rooms);
  const sharing = React.useRef(false);
  const estimateRef = React.useRef<HTMLElement>(null);
  const stored = React.useSyncExternalStore(
    subscribeClaimPacket,
    getClaimPacketSnapshot,
    getClaimPacketServerSnapshot,
  );

  if (!ready && stored.source === 'client') {
    setReady(true);
    if (stored.packet) {
      setCover(stored.packet.cover);
      setLoss(stored.packet.loss);
      setSituation(stored.packet.situation);
      setChecks(stored.packet.checks);
      if (stored.packet.rooms.length > 0) {
        setRooms(
          stored.packet.rooms.map((room) => ({
            ...emptyRoom(room.id),
            name: room.name,
            note: room.note,
          })),
        );
      }
    }
  }

  React.useEffect(() => {
    latest.current = rooms;
  }, [rooms]);

  React.useEffect(
    () => () => {
      for (const room of latest.current) {
        for (const slot of Object.values(room.photos))
          if (slot) URL.revokeObjectURL(slot.previewUrl);
      }
    },
    [],
  );

  React.useEffect(() => {
    if (!ready) return;
    saveClaimPacket({
      situation,
      checks,
      cover,
      loss,
      rooms: rooms.map(({ id, name, note }) => ({ id, name, note })),
    });
  }, [ready, situation, checks, cover, loss, rooms]);

  React.useEffect(() => {
    if (handoff)
      estimateRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
  }, [handoff]);

  const updateRoom = (id: string, patch: Partial<RoomState>) =>
    setRooms((prev) =>
      prev.map((room) => (room.id === id ? { ...room, ...patch } : room)),
    );

  const patchLoss = (patch: Partial<LossState>) =>
    setLoss((prev) => ({ ...prev, ...patch }));

  function toggleCheck(id: string) {
    setChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  async function pick(room: RoomState, key: PhotoSlotKey, file: File) {
    const blob = await resizeToJpeg(file, LOG_PHOTO_EDGE);
    const previous = room.photos[key];
    if (previous) URL.revokeObjectURL(previous.previewUrl);
    setRooms((prev) =>
      prev.map((r) =>
        r.id === room.id
          ? {
              ...r,
              photos: {
                ...r.photos,
                [key]: { blob, previewUrl: URL.createObjectURL(blob) },
              },
            }
          : r,
      ),
    );
  }

  function clear(room: RoomState, key: PhotoSlotKey) {
    const previous = room.photos[key];
    if (previous) URL.revokeObjectURL(previous.previewUrl);
    updateRoom(room.id, { photos: { ...room.photos, [key]: null } });
  }

  function addRoom() {
    setRooms((prev) => {
      const next =
        prev.reduce((max, room) => Math.max(max, roomSerial(room.id)), 0) + 1;
      return [...prev, emptyRoom(`room-${next}`)];
    });
  }

  function removeRoom(room: RoomState) {
    for (const slot of Object.values(room.photos))
      if (slot) URL.revokeObjectURL(slot.previewUrl);
    setRooms((prev) => prev.filter((r) => r.id !== room.id));
  }

  async function textList() {
    if (sharing.current) return;
    sharing.current = true;
    const text = es ? spanishChecklist(situation, cover.address) : checklistShareText(situation, cover.address);
    const url = `${site.url}${es ? '/es' : ''}/insurance-log#first-night`;
    try {
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: es ? 'Lista de la primera noche' : 'First-night checklist',
            text,
            url,
          });
          setShareStatus(es ? 'El menú para compartir está abierto.' : 'The share menu is open.');
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === 'AbortError')
            return;
        }
      }
      window.location.href = `sms:?&body=${encodeURIComponent(text)}`;
      setShareStatus(es ? 'Abriendo un texto con la lista.' : 'Opening a text with the list.');
    } finally {
      sharing.current = false;
    }
  }

  const logRooms = rooms.map((room) => ({
    name: room.name,
    note: room.note,
    photos: {
      wide: room.photos.wide?.blob ?? null,
      close: room.photos.close?.blob ?? null,
      wet: room.photos.wet?.blob ?? null,
    },
  }));
  const total = photoCount(logRooms);
  const carried = photosForEstimate(rooms);
  const building = status.kind === 'building';
  const progress = checklistProgress(situation, checks, loss);
  const nightActions = situation ? NIGHT_ACTIONS[situation] : [];

  const packetCover = (): LogCover => ({
    ...cover,
    waterStarted: loss.waterStarted ? formatWhen(loss.waterStarted) : '',
    waterStopped: loss.stillComingIn
      ? 'Still coming in'
      : loss.waterStopped
        ? formatWhen(loss.waterStopped)
        : '',
    materials: materialLabels(loss.materials).join(', '),
    moved: loss.nothingMoved ? 'Nothing was moved' : loss.moved.trim(),
    actions: checkedActionLabels(situation, checks)
      .map((label) => `• ${label}`)
      .join('\n'),
  });

  async function download() {
    if (total === 0 || building) return;
    setStatus({ kind: 'building' });
    try {
      const bytes = await buildInsurancePdf(packetCover(), logRooms);
      const filename = `claim-packet-${new Date().toISOString().slice(0, 10)}.pdf`;
      const url = URL.createObjectURL(
        new Blob([bytes as BlobPart], { type: 'application/pdf' }),
      );
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setStatus({ kind: 'done', filename });
    } catch {
      setStatus({ kind: 'error' });
    }
  }

  function openEstimate() {
    const water = waterActiveForLoss(loss);
    const lines: string[] = [];
    if (water === 'yes') lines.push('Water is still coming in.');
    if (water === 'no') lines.push('Water has stopped.');
    if (cover.claimNumber.trim()) {
      lines.push(`Claim number: ${cover.claimNumber.trim()}`);
    }
    const details = recoveryMessage(loss);
    if (details) lines.push(details);
    setHandoff({
      name: cover.owner,
      address: cover.address,
      service: situation === 'roof' ? 'storm-hail' : 'water-damage',
      carrier: cover.insurer,
      message: lines.join('\n'),
      photos: photosForEstimate(rooms),
    });
  }

  const setCoverField =
    (field: keyof CoverFields) =>
    (event: React.ChangeEvent<HTMLInputElement>) =>
      setCover((prev) => ({ ...prev, [field]: event.target.value }));

  return (
    <div className="space-y-20">
      <section
        id="first-night"
        aria-labelledby="first-night-title"
        className="max-w-lg scroll-mt-28"
      >
        <p className="eyebrow text-accent-ink">{es ? 'Primera noche' : 'First night'}</p>
        <h2 id="first-night-title" className="font-display t-md mt-4">
          {es ? 'Si el agua está entrando ahora.' : 'If water is coming in right now.'}
        </h2>
        <p className="mt-3 text-muted-foreground">
          {es
            ? 'Una lista corta para una fuga que sigue o un techo abierto. Envíela por texto a quien esté en la casa. Se queda en este teléfono y llena el paquete de abajo.'
            : 'A short list for a leak that is still going, or a roof that is open. Text it to whoever is at the house. It stays on this phone, and it fills in the packet below.'}
        </p>

        <div
          className="mt-8 grid gap-3"
          role="radiogroup"
          aria-label={es ? 'Qué está pasando' : 'What is happening'}
        >
          {NIGHT_SITUATIONS.map((item) => (
            <label key={item.value} className="cursor-pointer">
              <input
                type="radio"
                name="night-situation"
                value={item.value}
                checked={situation === item.value}
                onChange={() => setSituation(item.value)}
                className="peer sr-only"
              />
              <span className="block border border-input p-4 transition-colors peer-checked:border-accent peer-checked:bg-accent/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink">
                <span className="font-display block text-2xl">
                  {es
                    ? item.value === 'leak'
                      ? 'Fuga activa'
                      : 'Techo abierto'
                    : item.label}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {es
                    ? item.value === 'leak'
                      ? 'Un tubo, un aparato, o agua del cielo.'
                      : 'Tejas faltantes, o el techo abierto al clima.'
                    : item.body}
                </span>
              </span>
            </label>
          ))}
        </div>

        <div className="mt-6">
          <Button
            type="button"
            variant="accent"
            size="lg"
            className="w-full"
            onClick={() => void textList()}
          >
            {es ? 'Enviar esta lista por texto' : 'Text this list'}
            <Share aria-hidden />
          </Button>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            {stored.persisted && <p>{es ? 'Guardado en este teléfono.' : 'Saved on this phone.'}</p>}
            {shareStatus && <p role="status">{shareStatus}</p>}
          </div>
        </div>

        {situation && (
          <>
            <p
              className="mt-8 text-sm text-muted-foreground"
              aria-live="polite"
            >
              {es
                ? `${progress.done} de ${progress.total} hechos.`
                : `${progress.done} of ${progress.total} done.`}
            </p>
            <ol className="mt-4 space-y-3">
              {nightActions.map((action) => (
                <li key={action.id}>
                  <label className="flex min-h-14 cursor-pointer items-start gap-4 border border-border p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink">
                    <input
                      type="checkbox"
                      className="mt-1 size-5 shrink-0 accent-accent"
                      checked={checks.includes(action.id)}
                      onChange={() => toggleCheck(action.id)}
                    />
                    <span className="leading-relaxed">
                      {es ? nightActionEs[action.id] ?? action.label : action.label}
                    </span>
                  </label>
                </li>
              ))}
              <LossFactRows idPrefix="night" loss={loss} onChange={patchLoss} locale={locale} />
            </ol>
          </>
        )}
      </section>

      <section aria-labelledby="log-property">
        <p className="eyebrow text-accent-ink">{es ? 'Paso 1' : 'Step 1'}</p>
        <h2 id="log-property" className="font-display t-md mt-4">
          {es ? 'Sobre la propiedad.' : 'About the property.'}
        </h2>
        <p className="mt-3 max-w-[52ch] text-muted-foreground">
          {es
            ? 'Estos datos van en la primera página del PDF. Agregue lo que tenga. Todo aquí es opcional.'
            : 'These details go on the first page of the PDF. Add what you have. Everything here is optional.'}
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <Field id="log-owner" label={es ? 'Dueño de la propiedad' : 'Property owner'} optional>
            <Input
              id="log-owner"
              autoComplete="name"
              value={cover.owner}
              onChange={setCoverField('owner')}
            />
          </Field>
          <Field id="log-address" label={es ? 'Dirección de la propiedad' : 'Property address'} optional>
            <Input
              id="log-address"
              autoComplete="street-address"
              value={cover.address}
              onChange={setCoverField('address')}
            />
          </Field>
          <Field id="log-insurer" label={es ? 'Aseguradora' : 'Insurance company'} optional>
            <Input
              id="log-insurer"
              value={cover.insurer}
              onChange={setCoverField('insurer')}
            />
          </Field>
          <Field id="log-claim" label={es ? 'Número de reclamo' : 'Claim number'} optional>
            <Input
              id="log-claim"
              value={cover.claimNumber}
              onChange={setCoverField('claimNumber')}
            />
          </Field>
          <Field id="log-date" label={es ? 'Fecha del daño' : 'Date of damage'} optional>
            <Input
              id="log-date"
              type="date"
              value={cover.lossDate}
              onChange={setCoverField('lossDate')}
            />
          </Field>
        </div>
      </section>

      <section
        id="what-happened"
        aria-labelledby="log-loss"
        className="scroll-mt-28"
      >
        <p className="eyebrow text-accent-ink">{es ? 'Paso 2' : 'Step 2'}</p>
        <h2 id="log-loss" className="font-display t-md mt-4">
          {es ? 'Qué pasó.' : 'What happened.'}
        </h2>
        <p className="mt-3 max-w-[52ch] text-muted-foreground">
          {es
            ? 'Cuándo empezó y se detuvo el agua, qué movió y qué materiales se mojaron. La lista de arriba también llena esto. Todo aquí es opcional.'
            : 'When the water started and stopped, what you moved, and which materials got wet. The checklist above fills these in too. Everything here is optional.'}
        </p>
        <LossFacts idPrefix="loss" loss={loss} onChange={patchLoss} locale={locale} />
      </section>

      <section
        id="log-rooms"
        aria-labelledby="log-rooms-title"
        className="scroll-mt-28"
      >
        <p className="eyebrow text-accent-ink">{es ? 'Paso 3' : 'Step 3'}</p>
        <h2 id="log-rooms-title" className="font-display t-md mt-4">
          {es ? 'Fotografíe cada cuarto.' : 'Photograph each room.'}
        </h2>
        <p className="mt-3 max-w-[52ch] text-muted-foreground">
          {es
            ? 'Tome las fotos antes de mover, secar o tirar algo. Tres tomas por cuarto bastan.'
            : 'Take the photos before anything is moved, dried or thrown out. Three shots per room is enough.'}
        </p>

        <ol className="mt-10 space-y-12">
          {rooms.map((room, index) => (
            <li
              key={room.id}
              className="border border-border p-6 md:p-8"
              aria-label={es ? `Cuarto ${index + 1}` : `Room ${index + 1}`}
            >
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="min-w-[14rem] flex-1 sm:max-w-md">
                  <Field
                    id={`room-name-${room.id}`}
                    label={es ? `Cuarto ${index + 1}` : `Room ${index + 1}`}
                  >
                    <Input
                      id={`room-name-${room.id}`}
                      placeholder={es ? 'Cocina, pasillo, ático…' : 'Kitchen, hallway, attic…'}
                      value={room.name}
                      onChange={(e) =>
                        updateRoom(room.id, { name: e.target.value })
                      }
                    />
                  </Field>
                </div>
                {rooms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRoom(room)}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground underline underline-offset-[0.5em] transition-colors hover:text-accent-ink"
                  >
                    <Trash2 className="size-4" aria-hidden />
                    {es ? 'Quitar este cuarto' : 'Remove this room'}
                  </button>
                )}
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-3">
                {PHOTO_SLOTS.map((slot) => (
                  <PhotoSlot
                    key={slot.key}
                    id={`slot-${room.id}-${slot.key}`}
                    label={es ? slotLabelEs[slot.key] : slot.label}
                    prompt={es ? slotPromptEs[slot.key] : slot.prompt}
                    locale={locale}
                    slot={room.photos[slot.key]}
                    onPick={(file) => pick(room, slot.key, file)}
                    onClear={() => clear(room, slot.key)}
                  />
                ))}
              </div>

              <div className="mt-8">
                <Field id={`room-note-${room.id}`} label={es ? 'Notas' : 'Notes'} optional>
                  <Textarea
                    id={`room-note-${room.id}`}
                    rows={3}
                    maxLength={NOTE_LIMIT}
                    placeholder={
                      es
                        ? 'Qué ve, hasta dónde llegó y qué se mojó.'
                        : 'What you see, how far it spread, and what got wet.'
                    }
                    value={room.note}
                    onChange={(e) =>
                      updateRoom(room.id, { note: e.target.value })
                    }
                  />
                </Field>
                <p className="mt-1 text-right text-xs text-muted-foreground">
                  {room.note.length} / {NOTE_LIMIT}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Button
          type="button"
          variant="outline"
          size="lg"
          className="mt-10"
          onClick={addRoom}
        >
          <Plus aria-hidden />
          {es ? 'Agregar otro cuarto' : 'Add another room'}
        </Button>
      </section>

      <section aria-labelledby="log-download">
        <p className="eyebrow text-accent-ink">{es ? 'Paso 4' : 'Step 4'}</p>
        <h2 id="log-download" className="font-display t-md mt-4">
          {es ? 'Descargue su registro.' : 'Download your record.'}
        </h2>
        <p className="mt-3 max-w-[56ch] leading-relaxed text-muted-foreground">
          {es
            ? 'El PDF se hace en su navegador. Las fotos se quedan en este aparato. No se suben. Deje esta página abierta hasta que el archivo se descargue. Incluye lo que pasó y las fotos de cada cuarto. Puede entregárselo a su ajustador. No es un reclamo presentado ante su aseguradora.'
            : 'The PDF is made in your browser. Your photos stay on this device. They are not uploaded. Keep this page open until the file has downloaded. It includes what happened and the photos of each room. You can hand it to your adjuster. It is not a claim filed with your insurer.'}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button
            type="button"
            variant="accent"
            size="xl"
            onClick={download}
            disabled={total === 0 || building}
          >
            {building ? (
              <>
                {es ? 'Creando el PDF' : 'Building PDF'}
                <Loader2 className="animate-spin" aria-hidden />
              </>
            ) : (
              <>
                {es ? 'Descargar el PDF' : 'Download the PDF'}
                <Download aria-hidden />
              </>
            )}
          </Button>
          <p className={cn('text-sm text-muted-foreground')} aria-live="polite">
            {total === 0
              ? es
                ? 'Agregue al menos una foto y la descarga se activará.'
                : 'Add at least one photo, and the download will turn on.'
              : es
                ? `${total} ${total === 1 ? 'foto' : 'fotos'} en ${rooms.length} ${rooms.length === 1 ? 'cuarto' : 'cuartos'}.`
                : `${total} ${total === 1 ? 'photo' : 'photos'} across ${rooms.length} ${rooms.length === 1 ? 'room' : 'rooms'}.`}
          </p>
        </div>

        <div role="status" aria-live="polite" className="mt-6">
          {status.kind === 'done' && (
            <p className="max-w-[56ch] leading-relaxed">
              {es
                ? `Guardado ${status.filename}. Envíeselo a su ajustador y conserve una copia con los papeles del reclamo.`
                : `Saved ${status.filename}. Send it to your adjuster, and keep a copy with your claim papers.`}
            </p>
          )}
          {status.kind === 'error' && (
            <p role="alert" className="text-accent-ink">
              {es
                ? 'No pudimos crear el PDF. Inténtelo de nuevo en un momento.'
                : 'We could not build the PDF. Try again in a moment.'}
            </p>
          )}
        </div>
      </section>

      <section
        ref={estimateRef}
        aria-labelledby="log-estimate"
        className="scroll-mt-28"
      >
        <p className="eyebrow text-accent-ink">{es ? 'Después del paquete' : 'After the packet'}</p>
        <h2 id="log-estimate" className="font-display t-md mt-4">
          {es ? 'Envíe las fotos con una solicitud de ayuda.' : 'Send the photos with a request for help.'}
        </h2>
        <p className="mt-3 max-w-[56ch] leading-relaxed text-muted-foreground">
          {es
            ? 'El formulario puede incluir 6 fotos. Primero van los acercamientos y las fotos de lo que se mojó. El PDF conserva todas las fotos. No se envía nada hasta que usted envíe el formulario.'
            : 'The form can include 6 photos. Close-ups, and photos of what got wet, go first. The PDF keeps every photo. Nothing is sent until you submit the form.'}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          {es ? carrySummaryEs(total, carried.length) : carrySummary(total, carried.length)}
        </p>

        {handoff ? (
          <div className="mt-10 max-w-3xl">
            <LeadForm
              idPrefix="log"
              defaultName={handoff.name}
              defaultAddress={handoff.address}
              defaultService={handoff.service}
              defaultClaim="yes"
              defaultCarrier={handoff.carrier}
              defaultMessage={handoff.message}
              initialPhotos={handoff.photos}
            />
          </div>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="mt-8"
            onClick={openEstimate}
          >
            {es ? 'Seguir al formulario' : 'Continue to the form'}
          </Button>
        )}
      </section>
    </div>
  );
}
