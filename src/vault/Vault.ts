import Database from "@tauri-apps/plugin-sql";
import { Migrator } from "../database/migrator";
import { migrations } from "../database/migrations";

export type VaultLocation =
    | {
        type: "local";
         path: string;
    };


export interface VaultInfo {
    id: string;
    name: string;
    location: VaultLocation;
    encrypted: boolean;
};


export class Vault {

    private info: VaultInfo | null = null;
    private database: Database | null = null;
    private opened = false;

    /**
     * Open an existing vault.
     */
    async open(info: VaultInfo): Promise<void> {

        if (this.opened) {
            throw new Error(
                "A vault is already open."
            );
        }


        this.info = info;


        try {


            let databaseUrl: string;

            switch (info.location.type) {

                case "local":
                    databaseUrl = `sqlite:${info.location.path}`;
                    break;

                default:
                    throw new Error(
                        `Unsupported vault location: ${info.location.type}`
                    );
            }

            this.database = await Database.load(databaseUrl);

            this.opened = true;


            const migrator =
                new Migrator(
                    this.database,
                    migrations
                );

            await migrator.migrate();

            console.log(
                `Vault opened: ${info.name}`
            );

        } catch (error) {

            this.database = null;
            this.info = null;
            this.opened = false;

            console.error(
                "Failed to open Brew Vault:",
                error
            );

            throw error;
        }
    }


    /**
     * Close the currently open vault.
     */
    async close(): Promise<void> {

        if (!this.opened) {
            return;
        }

        // Database connection cleanup will go here.

        this.info = null;
        this.opened = false;
    }


    getDatabase(): Database {

        if (!this.database) {
            throw new Error(
                "Brew Vault is not open."
            );
        }

        return this.database;
    }

    /**
     * Determine whether a vault is currently open.
     */
    isOpen(): boolean {
        return this.opened;
    }


    /**
     * Get information about the current vault.
     */
    getInfo(): VaultInfo | null {
        return this.info;
    }
}