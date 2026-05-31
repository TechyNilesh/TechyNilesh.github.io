-- Research Visits (visiting / mobility positions)
CREATE TABLE IF NOT EXISTS research_visits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution TEXT NOT NULL,
  location TEXT,
  period TEXT,
  supervisor TEXT,
  supervisor_url TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Academic Service (Reviewer / PC member) — one row per venue
CREATE TABLE IF NOT EXISTS academic_service (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,                                  -- e.g. 'AAAI', 'Machine Learning (MACH, Springer)'
  category TEXT NOT NULL CHECK (category IN ('conference','journal','other')),
  years TEXT,                                          -- e.g. '2025, 2023, 2022, 2021'
  sort_order INTEGER DEFAULT 0
);

-- Seed: Research Visits
INSERT INTO research_visits (institution, location, period, supervisor, supervisor_url, sort_order) VALUES
  ('University of Porto, LIAAD – INESC TEC', 'Porto, Portugal', '2020', 'João Gama', 'https://www.dcc.fc.up.pt/~jgama/', 0),
  ('University of Waikato', 'Hamilton, New Zealand', '2019', 'Bernhard Pfahringer', 'https://profiles.waikato.ac.nz/bernhard.pfahringer', 1);

-- Seed: Academic Service — Conferences
INSERT INTO academic_service (name, category, years, sort_order) VALUES
  ('AAAI', 'conference', '2025', 0),
  ('IJCAI', 'conference', '2025, 2023, 2022, 2021', 1),
  ('AutoML', 'conference', '2025', 2),
  ('PAKDD', 'conference', '2023', 3),
  ('SAC', 'conference', '2023, 2022, 2021', 4),
  ('ECML PKDD', 'conference', '2022', 5),
  ('DSAA', 'conference', '2021', 6),
  ('Stream Reasoning Workshop', 'conference', '2021', 7);

-- Seed: Academic Service — Journals
INSERT INTO academic_service (name, category, years, sort_order) VALUES
  ('Machine Learning (MACH, Springer)', 'journal', '2022, 2021, 2020', 8),
  ('Evolutionary Intelligence (EVIN, Springer)', 'journal', '2021', 9),
  ('Data Mining and Knowledge Discovery (DMKD)', 'journal', '2021', 10);

-- Seed: Academic Service — Other
INSERT INTO academic_service (name, category, years, sort_order) VALUES
  ('Reviewer for a CEFIPRA Indo-French project', 'other', '2023', 11);
