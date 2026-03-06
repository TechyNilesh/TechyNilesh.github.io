-- Profile (single row)
CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  bio TEXT NOT NULL,
  location TEXT,
  email TEXT,
  profile_image_url TEXT,
  resume_url TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Experience
CREATE TABLE IF NOT EXISTS experiences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  period TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Education
CREATE TABLE IF NOT EXISTS education (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  period TEXT NOT NULL,
  detail TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Skills (categories with skills as JSON array)
CREATE TABLE IF NOT EXISTS skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  items TEXT NOT NULL,  -- JSON array: '["Python","JavaScript"]'
  sort_order INTEGER DEFAULT 0
);

-- Publications
CREATE TABLE IF NOT EXISTS publications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  authors TEXT NOT NULL,       -- JSON array: '["Nilesh Verma","Albert Bifet"]'
  venue TEXT NOT NULL,
  year INTEGER NOT NULL,
  date TEXT NOT NULL,
  abstract TEXT,
  keywords TEXT,               -- JSON array: '["AutoML","Data Streams"]'
  doi TEXT,
  paper_link TEXT,
  type TEXT NOT NULL CHECK (type IN ('conference','journal','book-chapter','patent','book')),
  slug TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Projects
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('product','opensource')),
  subtitle TEXT,
  description TEXT NOT NULL,
  tags TEXT NOT NULL,           -- JSON array: '["Voice AI","LLM"]'
  link TEXT NOT NULL,
  github_url TEXT,
  slug TEXT UNIQUE NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- Media
CREATE TABLE IF NOT EXISTS media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('news','poster','presentation')),
  date TEXT NOT NULL,
  description TEXT NOT NULL,
  source TEXT,
  tags TEXT,                    -- JSON array
  links TEXT,                   -- JSON array: '[{"text":"Paper","url":"https://..."}]'
  slug TEXT UNIQUE NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- Achievements
CREATE TABLE IF NOT EXISTS achievements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- Certifications
CREATE TABLE IF NOT EXISTS certifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  provider TEXT NOT NULL,
  year TEXT,
  link TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Images (shared across all entities, references R2 keys)
CREATE TABLE IF NOT EXISTS images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_type TEXT NOT NULL,    -- 'publication','project','media'
  entity_slug TEXT NOT NULL,    -- matches slug from parent table
  r2_key TEXT NOT NULL,         -- e.g. 'portfolio/images/media/conferences/kdd-2025/1.jpg'
  alt_text TEXT,
  sort_order INTEGER DEFAULT 0,
  uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_images_entity ON images(entity_type, entity_slug);
CREATE INDEX IF NOT EXISTS idx_publications_year ON publications(year DESC);
CREATE INDEX IF NOT EXISTS idx_projects_type ON projects(type);
CREATE INDEX IF NOT EXISTS idx_media_type ON media(type);
