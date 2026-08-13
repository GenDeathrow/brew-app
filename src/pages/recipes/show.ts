import { vaultManager } from "../../main";

interface Recipe {
    id: string;
    name: string;
    description: string | null;
    style: string | null;
    created_at: string;
    updated_at: string;
}


export function initRecipe(): void {
    // Page-specific initialization goes here.
}


export async function showRecipe(
    id: string
): Promise<string | null> {

    const db =
        vaultManager.current?.getDatabase();

    if (!db) {
        throw new Error("Brew Vault is not open.");
    }

    const results =
        await db.select<Recipe[]>(
            `
            SELECT
                id,
                name,
                description,
                style,
                created_at,
                updated_at
            FROM recipes
            WHERE id = ?
            LIMIT 1
            `,
            [id]
        );

    if (results.length === 0) {
        return null;
    }

    const recipe = results[0];

    return `
        <section class="mx-auto max-w-6xl space-y-6">

            <!-- Back -->
            <div>
                <a
                    href="#/recipes"
                    class="inline-flex items-center gap-2 text-sm font-medium
                           text-amber-600 hover:text-amber-700"
                >
                    ← Back to Recipes
                </a>
            </div>


            <!-- Header -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="p-6 sm:p-8">

                    <div class="flex flex-col gap-6
                                sm:flex-row sm:items-start sm:justify-between">

                        <div class="flex gap-5">

                            <div class="flex h-16 w-16 shrink-0 items-center
                                        justify-center rounded-xl bg-amber-100
                                        text-3xl dark:bg-amber-900/30">
                                🍺
                            </div>

                            <div>

                                <p class="text-xs font-semibold tracking-widest
                                          text-amber-600 uppercase">
                                    Recipe
                                </p>

                                <h1 class="mt-1 text-3xl font-bold tracking-tight
                                           text-gray-900 dark:text-white">
                                    ${escapeHtml(recipe.name)}
                                </h1>

                                ${
                                    recipe.style
                                        ? `
                                            <p class="mt-2 text-sm text-gray-500
                                                      dark:text-gray-400">
                                                ${escapeHtml(recipe.style)}
                                            </p>
                                        `
                                        : ""
                                }

                            </div>

                        </div>


                        <div class="flex gap-2">

                            <a
                                href="#/recipes/${encodeURIComponent(recipe.id)}/edit"
                                class="inline-flex items-center rounded-lg border
                                       border-gray-300 bg-white px-4 py-2.5
                                       text-sm font-medium text-gray-700
                                       hover:bg-gray-50
                                       dark:border-gray-600 dark:bg-gray-700
                                       dark:text-gray-200 dark:hover:bg-gray-600"
                            >
                                Edit
                            </a>

                            <a
                                href="#/batches/create?recipe=${encodeURIComponent(recipe.id)}"
                                class="inline-flex items-center rounded-lg
                                       bg-amber-600 px-4 py-2.5 text-sm
                                       font-semibold text-white
                                       hover:bg-amber-700"
                            >
                                Brew This
                            </a>

                        </div>

                    </div>


                    ${
                        recipe.description
                            ? `
                                <div class="mt-6 border-t border-gray-100 pt-6
                                            dark:border-gray-700">

                                    <p class="max-w-3xl text-sm leading-6
                                              text-gray-600 dark:text-gray-300">
                                        ${escapeHtml(recipe.description)}
                                    </p>

                                </div>
                            `
                            : ""
                    }

                </div>

            </div>


            <!-- Recipe Overview -->
            <div class="grid gap-6 lg:grid-cols-3">

                <!-- Stats -->
                <div class="lg:col-span-2">

                    <div class="rounded-xl border border-gray-200 bg-white
                                shadow-sm dark:border-gray-700 dark:bg-gray-800">

                        <div class="border-b border-gray-200 px-6 py-5
                                    dark:border-gray-700">

                            <h2 class="font-semibold text-gray-900 dark:text-white">
                                Recipe Overview
                            </h2>

                        </div>

                        <div class="grid gap-6 p-6 sm:grid-cols-2">

                            <div>
                                <p class="text-xs font-medium uppercase
                                          tracking-wide text-gray-500">
                                    Style
                                </p>

                                <p class="mt-2 font-semibold text-gray-900
                                          dark:text-white">
                                    ${escapeHtml(recipe.style ?? "Not specified")}
                                </p>
                            </div>


                            <div>
                                <p class="text-xs font-medium uppercase
                                          tracking-wide text-gray-500">
                                    Recipe ID
                                </p>

                                <p class="mt-2 truncate font-mono text-sm
                                          text-gray-700 dark:text-gray-300">
                                    ${escapeHtml(recipe.id)}
                                </p>
                            </div>


                            <div>
                                <p class="text-xs font-medium uppercase
                                          tracking-wide text-gray-500">
                                    Created
                                </p>

                                <p class="mt-2 font-semibold text-gray-900
                                          dark:text-white">
                                    ${formatDate(recipe.created_at)}
                                </p>
                            </div>


                            <div>
                                <p class="text-xs font-medium uppercase
                                          tracking-wide text-gray-500">
                                    Last Updated
                                </p>

                                <p class="mt-2 font-semibold text-gray-900
                                          dark:text-white">
                                    ${formatDate(recipe.updated_at)}
                                </p>
                            </div>

                        </div>

                    </div>

                </div>


                <!-- Quick Actions -->
                <div class="rounded-xl border border-gray-200 bg-white
                            shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-5
                                dark:border-gray-700">

                        <h2 class="font-semibold text-gray-900 dark:text-white">
                            Quick Actions
                        </h2>

                    </div>

                    <div class="space-y-2 p-4">

                        <a
                            href="#/batches/create?recipe=${encodeURIComponent(recipe.id)}"
                            class="flex items-center gap-3 rounded-lg px-3 py-3
                                   text-sm font-medium text-gray-700
                                   hover:bg-gray-50
                                   dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                            <span class="text-lg">🍺</span>
                            Start a Batch
                        </a>

                        <a
                            href="#/recipes/${encodeURIComponent(recipe.id)}/edit"
                            class="flex items-center gap-3 rounded-lg px-3 py-3
                                   text-sm font-medium text-gray-700
                                   hover:bg-gray-50
                                   dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                            <span class="text-lg">✏️</span>
                            Edit Recipe
                        </a>

                        <button
                            type="button"
                            id="duplicate-recipe"
                            data-recipe-id="${escapeHtml(recipe.id)}"
                            class="flex w-full items-center gap-3 rounded-lg
                                   px-3 py-3 text-left text-sm font-medium
                                   text-gray-700 hover:bg-gray-50
                                   dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                            <span class="text-lg">📋</span>
                            Duplicate Recipe
                        </button>

                    </div>

                </div>

            </div>


            <!-- Ingredients -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="flex items-center justify-between
                            border-b border-gray-200 px-6 py-5
                            dark:border-gray-700">

                    <div>
                        <h2 class="font-semibold text-gray-900 dark:text-white">
                            Ingredients
                        </h2>

                        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Ingredients and quantities for this recipe.
                        </p>
                    </div>

                    <button
                        type="button"
                        class="rounded-lg bg-amber-600 px-3 py-2 text-sm
                               font-semibold text-white hover:bg-amber-700"
                    >
                        + Add
                    </button>

                </div>

                <div class="p-6">

                    <div class="rounded-lg border border-dashed
                                border-gray-300 p-8 text-center
                                dark:border-gray-600">

                        <div class="text-3xl">
                            🌾
                        </div>

                        <p class="mt-3 text-sm font-medium text-gray-700
                                  dark:text-gray-300">
                            No ingredients yet
                        </p>

                        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Add grains, hops, honey, fruit, yeast, or other
                            ingredients to this recipe.
                        </p>

                    </div>

                </div>

            </div>


            <!-- Brewing Information -->
            <div class="grid gap-6 lg:grid-cols-2">

                <div class="rounded-xl border border-gray-200 bg-white
                            shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-5
                                dark:border-gray-700">

                        <h2 class="font-semibold text-gray-900 dark:text-white">
                            Targets
                        </h2>

                    </div>

                    <div class="grid grid-cols-2 gap-6 p-6">

                        ${targetStat("OG", "—")}
                        ${targetStat("FG", "—")}
                        ${targetStat("ABV", "—")}
                        ${targetStat("IBU", "—")}

                    </div>

                </div>


                <div class="rounded-xl border border-gray-200 bg-white
                            shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-5
                                dark:border-gray-700">

                        <h2 class="font-semibold text-gray-900 dark:text-white">
                            Brewing Notes
                        </h2>

                    </div>

                    <div class="p-6">

                        <p class="text-sm leading-6 text-gray-500 dark:text-gray-400">
                            No brewing notes have been added to this recipe.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    `;
}


function targetStat(
    label: string,
    value: string
): string {

    return `
        <div>
            <p class="text-xs font-medium uppercase tracking-wide text-gray-500">
                ${label}
            </p>

            <p class="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                ${value}
            </p>
        </div>
    `;
}


function formatDate(value: string): string {

    return new Date(value).toLocaleDateString(
        undefined,
        {
            year: "numeric",
            month: "short",
            day: "numeric"
        }
    );
}


function escapeHtml(value: string): string {

    return value
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
        .replace("'", "&#039;");
}