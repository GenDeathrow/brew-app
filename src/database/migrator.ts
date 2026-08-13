import Database from "@tauri-apps/plugin-sql";

export interface Migration {
    version: number;
    name: string;
    up: string;
    down: string;
}

export class Migrator {

    constructor(
        private db: Database,
        private migrations: Migration[]
    ) {}

    async migrate(): Promise<void> {

        await this.createMigrationTable();

        const applied =
            await this.getAppliedMigrations();

        for (const migration of this.migrations) {

            if (applied.has(migration.version)) {
                continue;
            }

            console.log(
                `Migrating: ${migration.name}`
            );

            await this.db.execute(
                "BEGIN TRANSACTION"
            );

            try {

                await this.db.execute(
                    migration.up
                );

                await this.db.execute(
                    `
                    INSERT INTO migrations (
                        version,
                        name,
                        migrated_at
                    )
                    VALUES (?, ?, ?)
                    `,
                    [
                        migration.version,
                        migration.name,
                        new Date().toISOString()
                    ]
                );

                await this.db.execute(
                    "COMMIT"
                );

            } catch (error) {

                await this.db.execute(
                    "ROLLBACK"
                );

                throw error;
            }
        }
    }

    private async createMigrationTable() {

        await this.db.execute(`
            CREATE TABLE IF NOT EXISTS migrations (
                version INTEGER PRIMARY KEY NOT NULL,
                name TEXT NOT NULL,
                migrated_at TEXT NOT NULL
            )
        `);
    }

    private async getAppliedMigrations() {

        const rows =
            await this.db.select<
                { version: number }[]
            >(`
                SELECT version
                FROM migrations
                ORDER BY version
            `);

        return new Set(
            rows.map(row => row.version)
        );
    }
}