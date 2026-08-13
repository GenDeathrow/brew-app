export function inventory(): string {
    return `
        <section class="mx-auto max-w-7xl space-y-6">

            <!-- Header -->
            <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p class="text-xs font-semibold tracking-widest text-green-600 uppercase">
                        Brewery Stock
                    </p>

                    <h2 class="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Inventory
                    </h2>

                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Keep track of ingredients, supplies, yeast, and brewing equipment.
                    </p>
                </div>

                <div class="flex gap-3">
                    <button
                        type="button"
                        class="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium
                               text-gray-700 shadow-sm transition hover:bg-gray-50
                               dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                    >
                        📥 Import
                    </button>

                    <a
                        href="#/inventory/new"
                        class="inline-flex items-center justify-center rounded-lg bg-green-600 px-4 py-2.5
                               text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                    >
                        + Add Item
                    </a>
                </div>
            </div>


            <!-- Inventory Stats -->
            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <!-- Total Items -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-green-100 text-xl dark:bg-green-900/30">
                            📦
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Inventory Items
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Nothing added yet
                            </p>
                        </div>

                    </div>
                </div>


                <!-- Fermentables -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-amber-100 text-xl dark:bg-amber-900/30">
                            🌾
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Fermentables
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Grains, extracts & sugars
                            </p>
                        </div>

                    </div>
                </div>


                <!-- Hops -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-lime-100 text-xl dark:bg-lime-900/30">
                            🌿
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Hops
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Varieties in stock
                            </p>
                        </div>

                    </div>
                </div>


                <!-- Low Stock -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-red-100 text-xl dark:bg-red-900/30">
                            ⚠️
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Low Stock
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Items need attention
                            </p>
                        </div>

                    </div>
                </div>

            </div>


            <!-- Search / Filters -->
            <div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="flex flex-col gap-3 lg:flex-row lg:items-center">

                    <!-- Search -->
                    <div class="relative flex-1">

                        <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                            🔍
                        </span>

                        <input
                            type="search"
                            placeholder="Search inventory..."
                            class="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm
                                   text-gray-900 outline-none transition
                                   focus:border-green-500 focus:ring-2 focus:ring-green-500/20
                                   dark:border-gray-600 dark:bg-gray-700 dark:text-white
                                   dark:placeholder-gray-400"
                        />

                    </div>


                    <!-- Category -->
                    <select
                        class="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700
                               outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20
                               dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                    >
                        <option value="">All Categories</option>
                        <option value="fermentable">Fermentables</option>
                        <option value="hop">Hops</option>
                        <option value="yeast">Yeast</option>
                        <option value="fruit">Fruit</option>
                        <option value="spice">Spices & Flavorings</option>
                        <option value="water">Water Additives</option>
                        <option value="misc">Miscellaneous</option>
                        <option value="equipment">Equipment</option>
                    </select>


                    <!-- Stock -->
                    <select
                        class="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700
                               outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20
                               dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                    >
                        <option value="">All Stock Levels</option>
                        <option value="in-stock">In Stock</option>
                        <option value="low">Low Stock</option>
                        <option value="out">Out of Stock</option>
                    </select>


                    <!-- Location -->
                    <select
                        class="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700
                               outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20
                               dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                    >
                        <option value="">All Locations</option>
                        <option value="brewery">Brewery</option>
                        <option value="cellar">Cellar</option>
                        <option value="storage">Storage</option>
                    </select>

                </div>

            </div>


            <!-- Inventory Content -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <!-- Table Header -->
                <div class="flex items-center justify-between border-b border-gray-200 px-6 py-4
                            dark:border-gray-700">

                    <div>
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Inventory
                        </h3>

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Your brewing supplies
                        </p>
                    </div>

                    <button
                        type="button"
                        class="text-sm font-medium text-green-600 hover:text-green-700"
                    >
                        Manage Categories
                    </button>

                </div>


                <!-- Empty State -->
                <div class="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">

                    <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-full
                                bg-green-100 text-4xl dark:bg-green-900/30">
                        📦
                    </div>

                    <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                        Your inventory is empty
                    </h3>

                    <p class="mt-2 max-w-lg text-sm leading-6 text-gray-500 dark:text-gray-400">
                        Add your grains, hops, yeast, fruit, sugars, and other
                        brewing supplies to keep track of what you have on hand.
                    </p>

                    <div class="mt-6 flex flex-col gap-3 sm:flex-row">

                        <a
                            href="#/inventory/new"
                            class="inline-flex items-center justify-center rounded-lg bg-green-600 px-5 py-2.5
                                   text-sm font-semibold text-white shadow-sm hover:bg-green-700"
                        >
                            + Add First Item
                        </a>

                        <a
                            href="#/inventory/import"
                            class="inline-flex items-center justify-center rounded-lg border border-gray-300
                                   bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm
                                   hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200
                                   dark:hover:bg-gray-600"
                        >
                            Import Inventory
                        </a>

                    </div>

                </div>

            </div>


            <!-- Inventory Categories -->
            <div>

                <div class="mb-4">
                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Inventory Categories
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Browse your brewing supplies by category.
                    </p>
                </div>


                <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

                    <!-- Fermentables -->
                    <a
                        href="#/inventory?category=fermentable"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">
                            🌾
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Fermentables
                        </h4>

                        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Grains, extracts & sugars
                        </p>
                    </a>


                    <!-- Hops -->
                    <a
                        href="#/inventory?category=hop"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">
                            🌿
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Hops
                        </h4>

                        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Pellets, cones & extracts
                        </p>
                    </a>


                    <!-- Yeast -->
                    <a
                        href="#/inventory?category=yeast"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">
                            🧫
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Yeast
                        </h4>

                        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Strains & cultures
                        </p>
                    </a>


                    <!-- Fruit -->
                    <a
                        href="#/inventory?category=fruit"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">
                            🍓
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Fruit
                        </h4>

                        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Fresh, frozen & processed
                        </p>
                    </a>


                    <!-- Flavorings -->
                    <a
                        href="#/inventory?category=spice"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">
                            🌶️
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Flavorings
                        </h4>

                        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Spices, herbs & additions
                        </p>
                    </a>


                    <!-- Equipment -->
                    <a
                        href="#/inventory?category=equipment"
                        class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">
                            ⚙️
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Equipment
                        </h4>

                        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Brewing gear & supplies
                        </p>
                    </a>

                </div>

            </div>


            <!-- Inventory Insights -->
            <div class="grid gap-6 lg:grid-cols-2">

                <!-- Low Stock -->
                <div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-red-100 text-lg dark:bg-red-900/30">
                            ⚠️
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Low Stock
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Items running low
                            </p>
                        </div>

                    </div>

                    <div class="mt-5 rounded-lg bg-gray-50 p-4 text-center dark:bg-gray-700/50">

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            No low-stock items
                        </p>

                    </div>

                </div>


                <!-- Shopping List -->
                <div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-blue-100 text-lg dark:bg-blue-900/30">
                            🛒
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Shopping List
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Ingredients needed for upcoming brews
                            </p>
                        </div>

                    </div>

                    <div class="mt-5 rounded-lg bg-gray-50 p-4 text-center dark:bg-gray-700/50">

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Your shopping list is empty
                        </p>

                    </div>

                </div>

            </div>

        </section>
    `;
}