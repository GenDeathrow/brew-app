import { Vault } from "./Vault";
import type { VaultInfo } from "./Vault";

export class VaultManager {

    private currentVault: Vault | null = null;


    async initialize(): Promise<void> {

        // For now, create/open the default local vault.

        const vaultInfo: VaultInfo = {
            id: "default",
            name: "Brew Vault",
            location: {
                type: "local",
                // path: "D:\\Projects\\BrewApp\\brew-app\\src-tauri\\database\\BrewVault.db",
                path: ".\\BrewVault.db",
            },
            encrypted: false,
        };

        console.log("Opening vault:", vaultInfo);
        await this.open(vaultInfo);
    }


    async open(info: VaultInfo): Promise<Vault> {

        if (this.currentVault) {
            await this.close();
        }

        const vault = new Vault();

        await vault.open(info);

        this.currentVault = vault;

        console.log("Vault opened:", info);
        return vault;
    }


    async close(): Promise<void> {

        if (!this.currentVault) {
            return;
        }

        await this.currentVault.close();

        this.currentVault = null;
    }


    get current(): Vault | null {
        return this.currentVault;
    }


    isOpen(): boolean {
        return this.currentVault?.isOpen() ?? false;
    }
}