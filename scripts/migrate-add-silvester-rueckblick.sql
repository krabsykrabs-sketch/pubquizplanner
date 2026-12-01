-- Adds the seasonal categories "Silvester" and "Jahresrückblick 2026" plus their
-- names in every non-German locale. Idempotent: safe to run more than once
-- (re-runs refresh names/icons but keep the original sort_order).
--
-- Columns: categories (slug, name_de, icon, sort_order) — name_en was dropped
-- by migrate-add-translations.ts; category_translations (category_id, locale,
-- name) with PK (category_id, locale).
--
-- A category only goes public in a locale (category page, sitemap, generator
-- chips, Silvester teaser) once it has MIN_QUESTIONS_PER_CATEGORY (30) approved
-- — and, outside German, translated — questions. Creating the rows early is
-- harmless.
--
-- Usage: psql "$DATABASE_URL" -f scripts/migrate-add-silvester-rueckblick.sql

BEGIN;

-- Two separate statements so each new category gets its own sort_order.
INSERT INTO categories (slug, name_de, icon, sort_order)
VALUES ('silvester', 'Silvester', '🎆',
        (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM categories))
ON CONFLICT (slug) DO UPDATE
  SET name_de = EXCLUDED.name_de, icon = EXCLUDED.icon;

INSERT INTO categories (slug, name_de, icon, sort_order)
VALUES ('jahresrueckblick-2026', 'Jahresrückblick 2026', '📅',
        (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM categories))
ON CONFLICT (slug) DO UPDATE
  SET name_de = EXCLUDED.name_de, icon = EXCLUDED.icon;

INSERT INTO category_translations (category_id, locale, name)
SELECT c.id, v.locale, v.name
FROM (VALUES
  ('silvester', 'nl', 'Oud en nieuw'),
  ('silvester', 'pl', 'Sylwester'),
  ('silvester', 'sv', 'Nyår'),
  ('silvester', 'fr', 'Nouvel An'),
  ('silvester', 'es', 'Nochevieja'),
  ('silvester', 'pt', 'Passagem de ano'),
  ('jahresrueckblick-2026', 'nl', 'Jaaroverzicht 2026'),
  ('jahresrueckblick-2026', 'pl', 'Podsumowanie roku 2026'),
  ('jahresrueckblick-2026', 'sv', 'Årskrönika 2026'),
  ('jahresrueckblick-2026', 'fr', 'Rétrospective 2026'),
  ('jahresrueckblick-2026', 'es', 'Resumen del año 2026'),
  ('jahresrueckblick-2026', 'pt', 'Retrospetiva 2026')
) AS v(slug, locale, name)
JOIN categories c ON c.slug = v.slug
ON CONFLICT (category_id, locale) DO UPDATE SET name = EXCLUDED.name;

COMMIT;

-- Check:
-- SELECT c.slug, c.name_de, c.icon, c.sort_order, ct.locale, ct.name
-- FROM categories c LEFT JOIN category_translations ct ON ct.category_id = c.id
-- WHERE c.slug IN ('silvester', 'jahresrueckblick-2026') ORDER BY c.slug, ct.locale;
