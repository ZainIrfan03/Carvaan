-- CARVAAN waitlist: initial schema
CREATE TABLE IF NOT EXISTS registrations (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name          TEXT    NOT NULL,
  email              TEXT    NOT NULL,
  phone              TEXT,
  city               TEXT    NOT NULL,
  motorcycle_model   TEXT,
  riding_experience  TEXT,
  riding_frequency   TEXT,
  interested_features TEXT,
  marketing_consent  INTEGER NOT NULL DEFAULT 0,
  created_at         TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);

-- Duplicate protection: one registration per email, case-insensitive.
CREATE UNIQUE INDEX IF NOT EXISTS idx_registrations_email ON registrations (lower(email));
CREATE INDEX IF NOT EXISTS idx_registrations_city ON registrations (city COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_registrations_created ON registrations (created_at);
