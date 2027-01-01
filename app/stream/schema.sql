-- The students who sign in, what they have bought, and the payments (Cloudflare D1 "officeros"). Times are seconds since 1970.
CREATE TABLE IF NOT EXISTS student (uid TEXT PRIMARY KEY, code TEXT NOT NULL, test INTEGER NOT NULL DEFAULT 0, phone TEXT, moves TEXT NOT NULL DEFAULT '[]', born INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS student_code ON student (code);
CREATE TABLE IF NOT EXISTS access (uid TEXT NOT NULL, subject TEXT NOT NULL, since INTEGER NOT NULL, until INTEGER NOT NULL, swapped INTEGER NOT NULL DEFAULT 0, seen TEXT NOT NULL DEFAULT '', PRIMARY KEY (uid, subject));
CREATE TABLE IF NOT EXISTS paid (token TEXT PRIMARY KEY, uid TEXT NOT NULL, product TEXT NOT NULL, subjects TEXT NOT NULL, at INTEGER NOT NULL, ord TEXT NOT NULL DEFAULT '', back INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS paid_uid ON paid (uid);
-- back: when Google gave the money back (0: not). note: when the list of refunds was last read.
CREATE TABLE IF NOT EXISTS note (k TEXT PRIMARY KEY, v TEXT NOT NULL);
-- Mistakes that students report (POST /word; read with tools/app/words.py). seen: when we dealt with it.
CREATE TABLE IF NOT EXISTS word (id INTEGER PRIMARY KEY, at INTEGER NOT NULL, by TEXT NOT NULL, about TEXT NOT NULL, what TEXT NOT NULL, text TEXT NOT NULL DEFAULT '', app INTEGER NOT NULL DEFAULT 0, mine TEXT NOT NULL DEFAULT '', seen INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS word_by ON word (by);
