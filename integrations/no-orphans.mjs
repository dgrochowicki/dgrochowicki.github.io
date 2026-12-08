// Polska typografia: jednoliterowe słowa (a, i, o, u, w, z) nie mogą zostać na końcu linii.
// Po buildzie zamienia spację po nich na twardą (U+00A0) w tekście stron PL.
// Strony EN (/en/) zostają bez zmian. Pomija <script>, <style>, <pre>, <code>, <textarea> i atrybuty.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NBSP = ' ';
// Słowo jednoliterowe na początku tekstu albo po spacji, nawiasie lub cudzysłowie, a po nim zwykła spacja
const ORPHAN = /(^|[\s(„"'« ])([aiouwzAIOUWZ]) +(?=\S)/g;
const SKIP = /^<(script|style|pre|code|textarea)\b/i;

function fixText(text) {
  let prev;
  do {
    prev = text;
    text = text.replace(ORPHAN, `$1$2${NBSP}`);
  } while (text !== prev); // „i w domu”: drugi przebieg łapie sąsiednie słowa
  return text;
}

export function fixHtml(html) {
  let out = '';
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) { out += fixText(html.slice(i)); break; }
    out += fixText(html.slice(i, lt));
    const skip = html.slice(lt, lt + 12).match(SKIP);
    if (skip) {
      const close = html.toLowerCase().indexOf(`</${skip[1].toLowerCase()}`, lt);
      const end = close === -1 ? html.length : html.indexOf('>', close) + 1;
      out += html.slice(lt, end);
      i = end;
    } else {
      const gt = html.indexOf('>', lt);
      const end = gt === -1 ? html.length : gt + 1;
      out += html.slice(lt, end);
      i = end;
    }
  }
  return out;
}

async function htmlFiles(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

export default function noOrphans() {
  return {
    name: 'no-orphans',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const en = join(root, 'en');
        let changed = 0;
        for (const file of await htmlFiles(root)) {
          if (file === en || file.startsWith(en + '/')) continue;
          const html = await readFile(file, 'utf8');
          const fixed = fixHtml(html);
          if (fixed !== html) { await writeFile(file, fixed); changed++; }
        }
        logger.info(`twarde spacje po jednoliterowych słowach: ${changed} stron PL`);
      },
    },
  };
}
