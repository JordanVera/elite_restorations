/**
 * Next.js `experimental.inlineCss` writes each stylesheet into the HTML
 * `<style>` tag and again into the RSC flight payload (`self.__next_f`).
 * Flight rows are split across several push() calls, and T-rows are
 * length-prefixed with the UTF-8 byte length. Join the pushes, drop CSS
 * text rows, and write the flight back as one payload. Hydration adopts
 * the existing `<style>` by href. Client navigations fetch CSS via <link>.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), '.next');
const PUSH_RE = /<script>self\.__next_f\.push\((.*?)\)<\/script>/gs;

function isCssText(text) {
  const trimmed = text.trimStart();
  if (!trimmed || trimmed.startsWith('{') || trimmed.startsWith('[')) return false;
  return (
    trimmed.startsWith('@font-face') ||
    trimmed.startsWith('@layer') ||
    trimmed.startsWith('@media') ||
    trimmed.startsWith('@supports') ||
    trimmed.startsWith('/*!') ||
    trimmed.startsWith('.kitchen-') ||
    trimmed.startsWith('.theme-switch') ||
    trimmed.startsWith(':root') ||
    /^[.#:a-zA-Z*][^{]*\{/.test(trimmed)
  );
}

function readUtf8Bytes(flight, start, byteLen) {
  let bytes = 0;
  let i = start;
  while (i < flight.length && bytes < byteLen) {
    const code = flight.codePointAt(i);
    const char = String.fromCodePoint(code);
    bytes += Buffer.byteLength(char, 'utf8');
    i += char.length;
  }
  if (bytes !== byteLen) return null;
  return { text: flight.slice(start, i), end: i };
}

function stripFlightCss(flight) {
  let out = '';
  let i = 0;
  let stripped = 0;
  let atRowStart = true;

  while (i < flight.length) {
    if (atRowStart) {
      const match = flight.slice(i).match(/^([0-9a-f]+):T([0-9a-f]+),/);
      if (match) {
        const start = i + match[0].length;
        const byteLen = Number.parseInt(match[2], 16);
        const read = readUtf8Bytes(flight, start, byteLen);
        if (!read) {
          throw new Error(`truncated T-row ${match[1]} at ${i}`);
        }
        if (isCssText(read.text)) {
          out += `${match[1]}:T0,`;
          stripped += byteLen;
        } else {
          out += match[0] + read.text;
        }
        i = read.end;
        atRowStart = true;
        continue;
      }
    }

    const ch = flight[i];
    out += ch;
    atRowStart = ch === '\n';
    i += 1;
  }

  return { flight: out, stripped };
}

function rewriteHtml(html) {
  const matches = [...html.matchAll(PUSH_RE)];
  if (!matches.length) return { html, stripped: 0 };

  const parsed = [];
  for (const match of matches) {
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch {
      return { html, stripped: 0 };
    }
    if (!Array.isArray(data) || typeof data[1] !== 'string') {
      return { html, stripped: 0 };
    }
    parsed.push(data);
  }

  const joined = parsed.map((row) => row[1]).join('');
  const result = stripFlightCss(joined);
  if (!result.stripped) return { html, stripped: 0 };

  let index = 0;
  const next = html.replace(PUSH_RE, () => {
    const data = parsed[index];
    const script =
      index === 0
        ? `<script>self.__next_f.push(${JSON.stringify([data[0], result.flight])})</script>`
        : '';
    index += 1;
    return script;
  });
  return { html: next, stripped: result.stripped };
}

function walk(dir, files) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
}

function main() {
  if (!fs.existsSync(ROOT)) {
    console.error('strip-flight-css: .next is missing; run next build first');
    process.exit(1);
  }
  const files = [];
  walk(ROOT, files);
  let htmlFiles = 0;
  let htmlBytes = 0;
  for (const file of files) {
    if (!file.endsWith('.html')) continue;
    const raw = fs.readFileSync(file, 'utf8');
    if (!raw.includes('self.__next_f')) continue;
    const { html, stripped } = rewriteHtml(raw);
    if (!stripped) continue;
    fs.writeFileSync(file, html);
    htmlFiles += 1;
    htmlBytes += stripped;
  }
  console.log(
    `strip-flight-css: removed ${htmlBytes} CSS bytes from flight payloads in ${htmlFiles} HTML files`,
  );
}

main();
