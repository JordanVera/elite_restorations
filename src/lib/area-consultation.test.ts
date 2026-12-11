import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { assertCopyAllowed } from './copy-guards';
import {
  CONSULTATION_DELAY_MS,
  CONSULTATION_DISMISS_MS,
  CONSULTATION_SCROLL_RATIO,
  CONSULTATION_STORAGE_KEY,
  consultationCopy,
  consultationHref,
  isDismissed,
  readDismissal,
  scrollPastThreshold,
  writeDismissal,
  type ConsultationLocale,
  type DismissalStores,
} from './area-consultation';

const AREAS = [
  'Bellaire',
  'The Heights',
  'West University',
  'River Oaks',
  'Pearland',
  'Memorial',
  'Cinco Ranch',
  'Spring Branch',
  'Houston',
  'Katy',
  'Sugar Land',
];

const BLOCKED = [
  /free estimate/i,
  /free consultation/i,
  /gratis/i,
  /\bcertified\b/i,
  /\bauthorized\b/i,
  /\bpreferred\b/i,
  /\bpartner\b/i,
  /\bdealer\b/i,
  /\bguarantee\b/i,
  /\bendorsed\b/i,
  /\bofficial\b/i,
  /77082/,
  /paid/i,
  /pagad/i,
];

const SOURCES = ['src/lib/area-consultation.ts', 'src/components/area-consultation-popup.tsx'];

function memoryStore() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

function stores(): DismissalStores {
  return { session: memoryStore(), local: memoryStore() };
}

describe('area consultation prompt', () => {
  it('waits 12 to 15 seconds or 45% scroll', () => {
    assert.ok(CONSULTATION_DELAY_MS >= 12_000);
    assert.ok(CONSULTATION_DELAY_MS <= 15_000);
    assert.equal(CONSULTATION_SCROLL_RATIO, 0.45);
    assert.equal(scrollPastThreshold(45, 200, 100), true);
    assert.equal(scrollPastThreshold(44.9, 200, 100), false);
    assert.equal(scrollPastThreshold(0, 80, 100), false);
  });

  it('remembers a dismissal in both stores and lets it age out', () => {
    const box = stores();
    assert.equal(readDismissal(box, 1_000), false);
    writeDismissal(box, 1_000);
    assert.equal(box.session.getItem(CONSULTATION_STORAGE_KEY), '1000');
    assert.equal(box.local.getItem(CONSULTATION_STORAGE_KEY), '1000');
    assert.equal(readDismissal(box, 1_000 + CONSULTATION_DISMISS_MS - 1), true);
    assert.equal(isDismissed(null, '1000', 1_000 + CONSULTATION_DISMISS_MS), false);
    assert.equal(isDismissed('1000', null, 1_000 + CONSULTATION_DISMISS_MS * 2), true);
    assert.equal(isDismissed(null, 'not-a-time', 5_000), true);

    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    const closed = { session: blocked, local: blocked };
    writeDismissal(closed, 5);
    assert.equal(readDismissal(closed, 5), false);
  });

  it('sends English and Spanish to the visit form', () => {
    for (const name of AREAS) {
      for (const locale of ['en', 'es'] as const) {
        const href = consultationHref(locale, name);
        const url = new URL(href, 'https://eliterestorations.com');
        assert.equal(url.pathname, locale === 'es' ? '/es/contact' : '/contact');
        assert.equal(url.hash, '#request');
        assert.equal(url.searchParams.get('note'), consultationCopy(locale, name).note);
        assert.equal(href.includes('estimate-request'), false);
      }
    }
  });

  it('keeps on-site consultation copy clear of blocked phrases', () => {
    const blobs: string[] = [];
    for (const name of AREAS) {
      for (const locale of ['en', 'es'] as const satisfies readonly ConsultationLocale[]) {
        const copy = consultationCopy(locale, name);
        const blob = Object.values(copy).join('\n');
        blobs.push(blob);
        assertCopyAllowed(`consultation ${locale} ${name}`, blob);
        for (const pattern of BLOCKED) {
          assert.equal(pattern.test(blob), false, `${locale} ${name} matched ${pattern}`);
        }
        if (locale === 'es') {
          assert.equal(copy.cta, 'Agenda una consulta en casa');
          assert.equal(copy.fee, 'Sin cargo por la consulta');
          assert.equal(copy.note, `Consulta en ${name}.`);
        } else {
          assert.equal(copy.cta, 'Schedule an on-site consultation');
          assert.equal(copy.fee, 'Consultation fee waived');
          assert.equal(copy.note, `On-site consultation in ${name}.`);
        }
      }
    }
    assert.ok(blobs.length > 0);
  });

  it('keeps blocked phrases out of the prompt source', () => {
    for (const file of SOURCES) {
      const source = readFileSync(file, 'utf8');
      for (const pattern of BLOCKED) {
        assert.equal(pattern.test(source), false, `${file} matched ${pattern}`);
      }
    }
  });
});
