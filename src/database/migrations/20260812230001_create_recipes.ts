export default {
    // version: 20260812230000,

    // name: "create_recipes",

    up: `
        CREATE TABLE recipes (
            id TEXT PRIMARY KEY NOT NULL,
            name TEXT NOT NULL,
            description TEXT,
            style TEXT,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );
    `,

    down: `
        DROP TABLE recipes;
    `
};