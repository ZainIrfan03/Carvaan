'use strict';
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const root = path.join(__dirname, '..');
const dbPath = path.resolve(root, process.env.DATABASE_PATH || './data/carvaan.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

// Tiny migration runner: applies migrations/*.sql in filename order, once each.
db.exec('CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)');
const dir = path.join(root, 'migrations');
const applied = new Set(db.prepare('SELECT name FROM _migrations').all().map((r) => r.name));
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) {
  if (applied.has(file)) continue;
  db.exec('BEGIN');
  try {
    db.exec(fs.readFileSync(path.join(dir, file), 'utf8'));
    db.prepare('INSERT INTO _migrations (name, applied_at) VALUES (?, ?)').run(file, new Date().toISOString());
    db.exec('COMMIT');
    console.log(`[db] applied migration ${file}`);
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

module.exports = { db, dbPath };
