import { vaultManager } from "../../main";

interface Recipe {
    id: string;
    name: string;
    description: string | null;
    style: string | null;
    created_at: string;
    updated_at: string;
}

export function initRecipes(): void {
}


export async function recipes(): Promise<string> {

    const db = vaultManager.current?.getDatabase();
    
    const recipeList = await db?.select<Recipe[]>(`
            SELECT
                id,
                name,
                description,
                style,
                created_at,
                updated_at
            FROM recipes
            ORDER BY updated_at DESC
        `);
    
    
    const hasRecipes = (recipeList?.length ?? 0) > 0;  
    

    console.log("Recipe List:", recipeList);
    console.log("Has Recipes:", hasRecipes);

    return `
        <section class="mx-auto max-w-7xl space-y-6">

            <!-- Header -->
            <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p class="text-xs font-semibold tracking-widest text-amber-600 uppercase">
                        Brew Library
                    </p>

                    <h2 class="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Recipes
                    </h2>

                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Create, organize, and refine your favorite recipes.
                    </p>
                </div>

                <a
                    href="#/recipes/create"
                    class="inline-flex items-center justify-center rounded-lg bg-amber-600 px-4 py-2.5
                           text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
                >
                    + New Recipe
                </a>
            </div>


            <!-- Toolbar -->
            <div class="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm
                        sm:flex-row sm:items-center dark:border-gray-700 dark:bg-gray-800">

                <!-- Search -->
                <div class="relative flex-1">
                    <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                        🔍
                    </span>

                    <input
                        type="search"
                        placeholder="Search recipes..."
                        class="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm
                               text-gray-900 outline-none transition
                               focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                               dark:border-gray-600 dark:bg-gray-700 dark:text-white
                               dark:placeholder-gray-400"
                    />
                </div>


                <!-- Type -->
                <select
                    class="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700
                           outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                           dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                >
                    <option value="">All Types</option>
                    <option value="beer">Beer</option>
                    <option value="wine">Wine</option>
                    <option value="mead">Mead</option>
                    <option value="cider">Cider</option>
                </select>


                <!-- Sort -->
                <select
                    class="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700
                           outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                           dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                >
                    <option>Recently Updated</option>
                    <option>Name</option>
                    <option>Style</option>
                    <option>Newest</option>
                </select>

            </div>



            ${
                hasRecipes
                    ? renderRecipeList(recipeList ?? [])
                    : renderEmptyState()
            }

           


            <!-- Recipe Types -->
            <div>
                <div class="mb-4">
                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Start with a style
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Choose a starting point for your next brew.
                    </p>
                </div>


                <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <!-- Beer -->
                    <a
                        href="#/recipes/create?type=beer"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-2xl dark:bg-amber-900/30">
                            🍺
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Beer
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            IPAs, stouts, lagers, ales, and everything in between.
                        </p>

                        <span class="mt-4 block text-sm font-medium text-amber-600">
                            Create beer →
                        </span>
                    </a>


                    <!-- Mead -->
                    <a
                        href="#/recipes/create?type=mead"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-2xl dark:bg-yellow-900/30">
                            🍯
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Mead
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Traditional, melomel, metheglin, and experimental meads.
                        </p>

                        <span class="mt-4 block text-sm font-medium text-amber-600">
                            Create mead →
                        </span>
                    </a>


                    <!-- Wine -->
                    <a
                        href="#/recipes/create?type=wine"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl dark:bg-purple-900/30">
                            🍷
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Wine
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Fruit wines, grape wines, and experimental creations.
                        </p>

                        <span class="mt-4 block text-sm font-medium text-amber-600">
                            Create wine →
                        </span>
                    </a>


                    <!-- Cider -->
                    <a
                        href="#/recipes/create?type=cider"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 text-2xl dark:bg-red-900/30">
                            🍎
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Cider
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Hard cider and other fermented fruit beverages.
                        </p>

                        <span class="mt-4 block text-sm font-medium text-amber-600">
                            Create cider →
                        </span>
                    </a>

                </div>
            </div>

        </section>
    `;
}




    function renderRecipeList( recipes: Recipe[] ): string {

    return `
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            ${recipes.map(recipe => `
                <a
                    href="#/recipes/${encodeURIComponent(recipe.id)}"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                           transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >

                    <div class="flex items-start justify-between gap-4">

                        <div class="flex h-12 w-12 shrink-0 items-center justify-center
                                    rounded-lg bg-amber-100 text-2xl
                                    dark:bg-amber-900/30">
                            🍺
                        </div>

                        <span class="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium
                                     text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                            ${recipe.style ?? "Recipe"}
                        </span>

                    </div>


                    <h3 class="mt-5 text-lg font-semibold text-gray-900
                               group-hover:text-amber-600 dark:text-white">

                        ${recipe.name}

                    </h3>


                    <p class="mt-2 line-clamp-2 text-sm leading-6 text-gray-500
                              dark:text-gray-400">

                        ${ recipe.description ?? "No description provided."
                        }

                    </p>


                    <div class="mt-5 flex items-center justify-between
                                border-t border-gray-100 pt-4
                                dark:border-gray-700">

                        <span class="text-xs text-gray-400">
                            Updated ${recipe.updated_at}
                        </span>

                        <span class="text-sm font-medium text-amber-600
                                     group-hover:text-amber-700">
                            View →
                        </span>

                    </div>

                </a>
            `).join("")}

        </div>
    `;
}


function renderEmptyState(): string {

    return `
        <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                    dark:border-gray-700 dark:bg-gray-800">

            <div class="flex min-h-[420px] flex-col items-center justify-center
                        px-6 py-12 text-center">

                <div class="mb-5 flex h-20 w-20 items-center justify-center
                            rounded-full bg-amber-100 text-4xl
                            dark:bg-amber-900/30">
                    📖
                </div>

                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                    Your recipe library is empty
                </h3>

                <p class="mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
                    Create your first recipe and start building your personal
                    collection of beers, wines, meads, and ciders.
                </p>

                <div class="mt-6 flex flex-col gap-3 sm:flex-row">

                    <a
                        href="#/recipes/create"
                        class="inline-flex items-center justify-center rounded-lg bg-amber-600
                               px-5 py-2.5 text-sm font-semibold text-white
                               shadow-sm hover:bg-amber-700"
                    >
                        + Create Your First Recipe
                    </a>

                    <a
                        href="#/recipes/import"
                        class="inline-flex items-center justify-center rounded-lg border
                               border-gray-300 bg-white px-5 py-2.5 text-sm font-medium
                               text-gray-700 shadow-sm hover:bg-gray-50
                               dark:border-gray-600 dark:bg-gray-700
                               dark:text-gray-200 dark:hover:bg-gray-600"
                    >
                        Import Recipe
                    </a>

                </div>

            </div>

        </div>
    `;
}