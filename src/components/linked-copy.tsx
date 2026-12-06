import type { ReactNode } from 'react';
import Link from 'next/link';

const COPY_LINK = /\[([^\]]+)\]\((\/[^\s)]+)\)/g;

const linkClassName =
  'underline decoration-foreground/30 underline-offset-[0.5em] transition-colors hover:decoration-accent-ink';

/** Renders `[anchor](/internal-path)` as an in-copy link. Other text is unchanged. */
export function LinkedCopy({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  const pattern = new RegExp(COPY_LINK.source, 'g');
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    const label = match[1];
    const href = match[2];
    if (label && href) {
      nodes.push(
        <Link key={`${href}-${match.index}`} href={href} className={linkClassName}>
          {label}
        </Link>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    nodes.push(text.slice(last));
  }
  if (nodes.length === 0) return text;
  return <>{nodes}</>;
}
