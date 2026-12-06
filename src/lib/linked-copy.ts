/** Replace markdown-style internal links with the visible anchor text. */
export function visibleCopy(text: string) {
  return text.replace(/\[([^\]]+)\]\((\/[^\s)]+)\)/g, '$1');
}
