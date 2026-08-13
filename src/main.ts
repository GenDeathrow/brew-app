import { Router } from "./router/router";
import { registerRoutes } from "./routes";
import { appLayout } from "./layouts/app-layout";
import { VaultManager } from "./vault/VaultManager";



const router = new Router();

registerRoutes(router);

export const vaultManager = new VaultManager();

const app = document.querySelector<HTMLDivElement>("#app");
    
async function initialize(): Promise<void> {

    try {

      await vaultManager.initialize();


    } catch (error) {

        console.error(
            "Failed to initialize application:",
            error
        );

        if (app) {
            app.innerHTML = `
                <div class="flex min-h-screen items-center justify-center p-8">
                    <div class="max-w-md text-center">

                        <h1 class="text-2xl font-bold text-red-600">
                            Unable to Start Brew Vault
                        </h1>

                        <p class="mt-3 text-gray-600">
                            Brew Vault could not be initialized.
                        </p>

                        <p class="mt-2 text-sm text-gray-500">
                            Check the application logs for more information.
                        </p>

                    </div>
                </div>
            `;
        }
  }
  

  

}

async function navigate(path: string): Promise<void> {

    if (!app) {
        return;
    }

    const response = await router.navigate(path);

    if (!response) {
        app.innerHTML = `
            <div class="p-8">
                <h1 class="text-2xl font-bold">
                    Page Not Found
                </h1>
            </div>
        `;

        return;
    }

    if (response.redirect) {
        await navigate(response.redirect);
        return;
    }

    if (response.html) {
        app.innerHTML = appLayout(response.html);
    }

    response.init?.();
}


function handleNavigation(): void {

    const hash = window.location.hash;

    const path = hash && hash !== "#"
            ? hash.substring(1)
            : "/";

    navigate(path);
}


window.addEventListener(
    "hashchange",
    handleNavigation
);

await initialize();

handleNavigation();







// window.addEventListener("DOMContentLoaded", () => {
//   window.addEventListener("hashchange", router);

//    router();
// });
