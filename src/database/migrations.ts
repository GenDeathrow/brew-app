import type { Migration } from "./migrator";

// Provide typings for Vite's import.meta.glob to satisfy TypeScript
declare global {
    interface ImportMeta {
        glob(pattern: string, options?: any): Record<string, unknown>;
    }
}
export {};

const migrationModules = import.meta.glob(
    "./migrations/*.ts",
    {
        eager: true,
        import: "default"
    }
);

export const migrations: Migration[] =
    Object.entries(migrationModules)
        // .map(migration => migration as Migration)
        .map(
            ([path, migration]) => {

            const filename =
                path.split("/").pop()!;

            const match =
                filename.match(
                    /^(\d+)_(.+)\.ts$/
                );

            if (!match) {
                throw new Error(
                    `Invalid migration filename: ${filename}`
                );
            }

            const version = Number(match[1]);

            const name = match[2];

                console.log(`Loaded migration: ${version} - ${name}`);
                
            return {
                version,
                name,
                ...(migration as Omit<
                    Migration,
                    "version" | "name"
                >)
            };
        })
        .sort(
            (a, b) =>
                a.version - b.version
        );