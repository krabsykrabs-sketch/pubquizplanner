// Message-catalog consistency check: every src/i18n/<locale>.json must have
// exactly the keys of de.json (the source), every message must be valid ICU,
// and a translation may only use arguments the German message also uses (the
// call sites pass what German needs; an unknown argument would throw).
//
// Usage: node scripts/check-i18n-keys.mjs   (exit code 1 on any problem)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, TYPE } from '@formatjs/icu-messageformat-parser';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'i18n');
const SOURCE = 'de';

function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

function argNames(elements, out = new Set()) {
  for (const el of elements) {
    if (el.type === TYPE.argument || el.type === TYPE.number || el.type === TYPE.date || el.type === TYPE.time) out.add(el.value);
    if (el.type === TYPE.select || el.type === TYPE.plural) {
      out.add(el.value);
      for (const opt of Object.values(el.options)) argNames(opt.value, out);
    }
    if (el.type === TYPE.tag) argNames(el.children, out);
  }
  return out;
}

const load = (l) => flatten(JSON.parse(readFileSync(join(DIR, `${l}.json`), 'utf8')));
const source = load(SOURCE);
const locales = readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));

let problems = 0;
const report = (msg) => {
  problems++;
  console.error(msg);
};

for (const locale of locales) {
  const messages = load(locale);
  for (const key of Object.keys(source)) {
    if (!(key in messages)) report(`${locale}: missing key ${key}`);
  }
  for (const [key, value] of Object.entries(messages)) {
    if (!(key in source)) report(`${locale}: extra key ${key}`);
    let ast;
    try {
      ast = parse(String(value));
    } catch (e) {
      report(`${locale}: ${key} is not valid ICU (${e.message})`);
      continue;
    }
    if (locale !== SOURCE && key in source) {
      const allowed = argNames(parse(String(source[key])));
      for (const name of argNames(ast)) {
        if (!allowed.has(name)) report(`${locale}: ${key} uses {${name}}, which ${SOURCE}.json does not`);
      }
    }
  }
}

if (problems) {
  console.error(`\n${problems} problem(s) in the message catalogs.`);
  process.exit(1);
}
console.log(`i18n catalogs OK: ${locales.join(', ')} match ${SOURCE}.json (${Object.keys(source).length} keys).`);
