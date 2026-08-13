export default {
    // version: 20260812230001,

    // name: "update_recipes",

    up: `
        ALTER TABLE recipes
        ADD COLUMN notes TEXT;
    `,

    down: `
        ALTER TABLE recipes
        DROP COLUMN notes;
    `
};