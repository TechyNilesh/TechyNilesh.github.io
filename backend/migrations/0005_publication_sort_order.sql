ALTER TABLE publications ADD COLUMN sort_order INTEGER DEFAULT 0;

WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY year DESC, id DESC) - 1 AS rn
  FROM publications
)
UPDATE publications
SET sort_order = (
  SELECT rn FROM ranked WHERE ranked.id = publications.id
);
