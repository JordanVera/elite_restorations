import { visibleCopy } from '@/lib/linked-copy';

export function wordCount(parts: readonly (string | undefined | null | false)[]) {
  return parts
    .filter((part): part is string => typeof part === 'string' && part.trim().length > 0)
    .map(visibleCopy)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean).length;
}
