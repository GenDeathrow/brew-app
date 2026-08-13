import { sidebar } from "../components/sidebar";
import { header } from "../components/header";
import { footer } from "../components/footer";

export function appLayout(content: string): string {
    return `
        <div class="app">

         ${sidebar()}       

            <div class="app-content w-full h-full">

                ${header()}

                <main class="page-content pt-8">
                    ${content}
                </main>

                ${footer()}

            </div>

        </div>
    `;
}