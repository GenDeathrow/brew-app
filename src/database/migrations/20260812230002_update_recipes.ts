export default {
    // version: 20260812230002,

    // name: "update_2_recipes",


    up: `
        ALTER TABLE recipes
        ADD COLUMN knots TEXT;
    `,

    down: `
        ALTER TABLE recipes
        DROP COLUMN knots;
    `
};