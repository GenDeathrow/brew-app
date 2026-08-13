CREATE TABLE recipes (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    style TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);