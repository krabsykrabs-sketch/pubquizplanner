// Insert authored questions as status='pending' for manual admin review.
// Reads data/new-questions/<category-slug>.json (array of question objects)
// and data/new-questions/manual-fable.json (object keyed by category slug).
// Skips questions whose exact text already exists. Never approves anything.
//
// Usage: DATABASE_URL=... node scripts/insert-pending-questions.mjs [--dry-run] [--dir=data/new-questions] [--batch=<id>] [--slugs=a,b]
//        DATABASE_URL=... node scripts/insert-pending-questions.mjs --file=<path.json> --slug=<category> [--dry-run] [--batch=<id>]
// --slugs limits the run to those <slug>.json files and skips manual-fable.json.
// --file + --slug imports one JSON array from anywhere into that category
// (ignores --dir, --slugs and manual-fable.json).
//
// Each question may carry an optional `locales` array (e.g. ["nl"]), written
// to questions.locales: the locales it may appear in. Omitted/null = all.
import pg from 'pg';
import { readFileSync, existsSync } from 'fs';

const DRY = process.argv.includes('--dry-run');
const argValue = (name, fallback) => {
  const arg = process.argv.find((a) => a.startsWith(`--${name}=`));
  return arg ? arg.slice(name.length + 3) : fallback;
};
const DIR = argValue('dir', 'data/new-questions');
const BATCH_ID = argValue('batch', 'fable5-authoring-2026-07-02');
const SOURCE = 'claude-fable-5';
const SLUGS = argValue('slugs', 'sprache,kunst-kultur,logik-mathe,technik,popkultur,sport').split(',');
const ONLY_SLUG_FILES = process.argv.some((a) => a.startsWith('--slugs='));
const FILE = argValue('file', null);
const FILE_SLUG = argValue('slug', null);
// Mirrors LOCALES in src/config/locales.ts (plain .mjs can't import the TS config).
const KNOWN_LOCALES = ['de', 'nl', 'pl', 'sv', 'fr', 'es', 'pt'];

if ((FILE === null) !== (FILE_SLUG === null)) {
  console.error('--file and --slug must be given together');
  process.exit(1);
}
if (FILE !== null && !existsSync(FILE)) {
  console.error(`file not found: ${FILE}`);
  process.exit(1);
}

// undefined/null -> null (all locales); a non-empty array of known locale
// codes -> that array (lowercased, deduplicated); anything else -> false.
function parseLocales(value) {
  if (value === undefined || value === null) return null;
  if (!Array.isArray(value) || value.length === 0) return false;
  const codes = [...new Set(value.map((l) => String(l).trim().toLowerCase()))];
  return codes.every((l) => KNOWN_LOCALES.includes(l)) ? codes : false;
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const { rows: cats } = await client.query('SELECT id, slug FROM categories');
const catBySlug = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

// Collect per category: agent files + manual file
const bySlug = {};
if (FILE !== null) {
  const data = JSON.parse(readFileSync(FILE, 'utf8'));
  if (!Array.isArray(data)) {
    console.error(`${FILE}: expected a JSON array of questions`);
    process.exit(1);
  }
  bySlug[FILE_SLUG] = data;
}
for (const slug of FILE !== null ? [] : SLUGS) {
  bySlug[slug] = [];
  const file = `${DIR}/${slug}.json`;
  if (existsSync(file)) bySlug[slug].push(...JSON.parse(readFileSync(file, 'utf8')));
}
const manualFile = `${DIR}/manual-fable.json`;
if (FILE === null && !ONLY_SLUG_FILES && existsSync(manualFile)) {
  const manual = JSON.parse(readFileSync(manualFile, 'utf8'));
  for (const [slug, qs] of Object.entries(manual)) {
    (bySlug[slug] ??= []).push(...qs);
  }
}

let inserted = 0;
let skippedDupes = 0;
let invalid = 0;

for (const [slug, questions] of Object.entries(bySlug)) {
  const categoryId = catBySlug[slug];
  if (!categoryId) {
    console.error(`unknown category: ${slug}`);
    continue;
  }
  for (const q of questions) {
    if (!q.text_de || !q.answer_de) {
      invalid++;
      continue;
    }
    const locales = parseLocales(q.locales);
    if (locales === false) {
      invalid++;
      console.error(`  invalid locales [${slug}] ${JSON.stringify(q.locales)}: ${q.text_de.slice(0, 60)}`);
      continue;
    }
    const { rows: existing } = await client.query(
      'SELECT id FROM questions WHERE lower(trim(text_de)) = lower(trim($1)) LIMIT 1',
      [q.text_de]
    );
    if (existing.length > 0) {
      skippedDupes++;
      console.log(`  dupe skipped [${slug}]: ${q.text_de.slice(0, 60)}`);
      continue;
    }
    if (!DRY) {
      await client.query(
        `INSERT INTO questions
         (category_id, text_de, answer_de, fun_fact_de, difficulty, tags,
          source, status, generation_batch_id, verified, locales)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', $8, false, $9)`,
        [
          categoryId,
          q.text_de.trim(),
          q.answer_de.trim(),
          q.fun_fact_de?.trim() || null,
          [1, 2, 3].includes(q.difficulty) ? q.difficulty : 2,
          q.tags?.length ? q.tags : null,
          SOURCE,
          BATCH_ID,
          locales,
        ]
      );
    }
    inserted++;
  }
  console.log(`${slug}: ${questions.length} authored`);
}

console.log(
  `\n${DRY ? 'DRY RUN — would insert' : 'Inserted'} ${inserted} pending questions (batch ${BATCH_ID}); ${skippedDupes} duplicates skipped, ${invalid} invalid entries`
);
await client.end();
