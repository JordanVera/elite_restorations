/** Meta descriptions stay inside the snippet length the site already enforces. */
export const META_MIN = 135;
export const META_MAX = 155;

export function zipListPhrase(current: string, joiner: { inWord: string; andWord: string }) {
  const unique = [
    ...new Set(
      [...current.matchAll(/\b(7\d{4})\b/g)]
        .map((match) => match[1] ?? '')
        .filter((code) => code.length > 0 && code !== '77082'),
    ),
  ];
  if (unique.length === 0) return '';
  if (unique.length === 1) return ` ${joiner.inWord} ${unique[0]}`;
  if (unique.length === 2) return ` ${joiner.inWord} ${unique[0]} ${joiner.andWord} ${unique[1]}`;
  return ` ${joiner.inWord} ${unique.slice(0, -1).join(', ')}, ${joiner.andWord} ${unique[unique.length - 1]}`;
}

export function squeeze(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

const danglingWord =
  /^(?:and|or|for|with|on|in|of|to|a|an|the|from|y|o|de|del|en|con|por|para|los|las|el|la|un|una)$/i;

export function capClause(clause: string) {
  const text = clause
    .replace(/\.$/, '')
    .replace(/[,;:]+$/g, '')
    .trim();
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

export function shortenClause(clause: string, room: number) {
  const words = clause.replace(/\.$/, '').split(/\s+/);
  while (words.length > 3 && capClause(words.join(' ')).length > room) words.pop();
  while (words.length > 2 && danglingWord.test((words[words.length - 1] ?? '').replace(/[,;:]+$/g, ''))) {
    words.pop();
  }
  return capClause(words.join(' '));
}

/**
 * Keeps the lead and the local detail, then adds the longest optional
 * sentence that still fits until the description is in range.
 */
export function composeMeta(
  lead: string,
  detail: string,
  optional: readonly string[],
  phone: string,
) {
  let sentence = capClause(detail);
  let base = squeeze(`${lead} ${sentence}${phone}`);
  if (base.length > META_MAX) {
    const room = META_MAX - squeeze(lead).length - phone.length - 1;
    sentence = shortenClause(detail, room);
    base = squeeze(`${lead} ${sentence}${phone}`);
  }
  const text = fillToMin([squeeze(lead), sentence], optional, phone);
  if (text.length < META_MIN || text.length > META_MAX) {
    throw new Error(`Meta description is ${text.length} characters: ${text}`);
  }
  return text;
}

function fillToMin(required: string[], optional: readonly string[], phone: string) {
  let body = squeeze(required.join(' '));
  const unused = optional.filter((item) => item.length > 0);
  let guard = 0;
  while (squeeze(`${body}${phone}`).length < META_MIN && unused.length > 0 && guard < 12) {
    guard += 1;
    const room = META_MAX - squeeze(`${body}${phone}`).length - 1;
    let best = -1;
    for (let index = 0; index < unused.length; index += 1) {
      const candidate = unused[index] ?? '';
      if (candidate.length <= room && (best < 0 || candidate.length > (unused[best]?.length ?? 0))) {
        best = index;
      }
    }
    if (best < 0) break;
    body = `${body} ${unused[best]}`;
    unused.splice(best, 1);
  }
  return squeeze(`${body}${phone}`);
}
