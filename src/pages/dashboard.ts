export function dashboard(): string {
    return `
        <section class="mx-auto max-w-7xl space-y-8">

            <!-- Header -->
            <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p class="text-xs font-semibold tracking-widest text-amber-600 uppercase">
                        Brewing Overview
                    </p>

                    <h2 class="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Welcome back 👋
                    </h2>

                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Keep track of your batches, fermentation, recipes, and inventory.
                    </p>
                </div>

                <div class="flex gap-3">
                    <a
                        href="#/recipes/new"
                        class="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium
                               text-gray-700 shadow-sm transition hover:bg-gray-50
                               dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                    >
                        + New Recipe
                    </a>

                    <a
                        href="#/batches/new"
                        class="rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white
                               shadow-sm transition hover:bg-amber-700"
                    >
                        🍺 Start Brew
                    </a>
                </div>
            </div>


            <!-- Stats -->
            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <!-- Active Batches -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div class="flex items-center gap-4">
                        <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-xl dark:bg-amber-900/30">
                            🍺
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Active Batches
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                No active brews
                            </p>
                        </div>
                    </div>
                </div>


                <!-- Fermenting -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div class="flex items-center gap-4">
                        <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-xl dark:bg-purple-900/30">
                            🧪
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Fermenting
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Nothing fermenting
                            </p>
                        </div>
                    </div>
                </div>


                <!-- Recipes -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div class="flex items-center gap-4">
                        <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-xl dark:bg-blue-900/30">
                            📖
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Recipes
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Create your first
                            </p>
                        </div>
                    </div>
                </div>


                <!-- Inventory -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div class="flex items-center gap-4">
                        <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-xl dark:bg-green-900/30">
                            📦
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Ingredients
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Inventory is empty
                            </p>
                        </div>
                    </div>
                </div>

            </div>


            <!-- Main Content -->
            <div class="grid gap-6 lg:grid-cols-3">

                <!-- Currently Brewing -->
                <div class="rounded-xl border border-gray-200 bg-white shadow-sm lg:col-span-2 dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Currently Brewing
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Your active batches
                            </p>
                        </div>

                        <a
                            href="#/batches"
                            class="text-sm font-medium text-amber-600 hover:text-amber-700"
                        >
                            View all →
                        </a>
                    </div>


                    <!-- Empty State -->
                    <div class="flex min-h-72 flex-col items-center justify-center px-6 text-center">

                        <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl dark:bg-gray-700">
                            🍻
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            No active batches
                        </h4>

                        <p class="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">
                            Start a brew to begin tracking fermentation,
                            gravity, temperature, and more.
                        </p>

                        <a
                            href="#/batches/new"
                            class="mt-5 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white
                                   hover:bg-amber-700"
                        >
                            Start Your First Brew
                        </a>

                    </div>

                </div>


                <!-- Upcoming -->
                <div class="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Upcoming
                        </h3>

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Things that need your attention
                        </p>
                    </div>

                    <div class="flex min-h-72 flex-col items-center justify-center px-6 text-center">

                        <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-xl dark:bg-gray-700">
                            📅
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Nothing scheduled
                        </h4>

                        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Upcoming brew days and fermentation tasks
                            will appear here.
                        </p>

                    </div>

                </div>

            </div>


            <!-- Quick Actions -->
            <div>

                <div class="mb-4">
                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Quick Actions
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Common brewing tasks
                    </p>
                </div>


                <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <a
                        href="#/recipes/new"
                        class="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5
                               shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xl dark:bg-blue-900/30">
                            📖
                        </div>

                        <div class="min-w-0">
                            <h4 class="font-semibold text-gray-900 dark:text-white">
                                Create Recipe
                            </h4>

                            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Build a beer, wine, or mead recipe.
                            </p>
                        </div>

                        <span class="ml-auto text-gray-400 transition group-hover:translate-x-1">
                            →
                        </span>
                    </a>


                    <a
                        href="#/batches/new"
                        class="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5
                               shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-xl dark:bg-amber-900/30">
                            🍺
                        </div>

                        <div class="min-w-0">
                            <h4 class="font-semibold text-gray-900 dark:text-white">
                                Start a Batch
                            </h4>

                            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Turn a recipe into an active brew.
                            </p>
                        </div>

                        <span class="ml-auto text-gray-400 transition group-hover:translate-x-1">
                            →
                        </span>
                    </a>


                    <a
                        href="#/calculators"
                        class="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5
                               shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-xl dark:bg-purple-900/30">
                            🧮
                        </div>

                        <div class="min-w-0">
                            <h4 class="font-semibold text-gray-900 dark:text-white">
                                Calculators
                            </h4>

                            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Gravity, ABV, priming, dilution, and more.
                            </p>
                        </div>

                        <span class="ml-auto text-gray-400 transition group-hover:translate-x-1">
                            →
                        </span>
                    </a>


                    <a
                        href="#/inventory"
                        class="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5
                               shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                               dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-100 text-xl dark:bg-green-900/30">
                            📦
                        </div>

                        <div class="min-w-0">
                            <h4 class="font-semibold text-gray-900 dark:text-white">
                                Inventory
                            </h4>

                            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Manage ingredients and supplies.
                            </p>
                        </div>

                        <span class="ml-auto text-gray-400 transition group-hover:translate-x-1">
                            →
                        </span>
                    </a>

                </div>

            </div>


            <!-- Bottom Row -->
            <div class="grid gap-6 lg:grid-cols-2">

                <!-- Recent Activity -->
                <div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">

                    <div class="mb-5">
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Recent Activity
                        </h3>

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Your latest brewing activity
                        </p>
                    </div>

                    <div class="flex items-center gap-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-700/50">

                        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm dark:bg-gray-700">
                            📝
                        </div>

                        <div>
                            <p class="text-sm font-medium text-gray-900 dark:text-white">
                                No activity yet
                            </p>

                            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Your brewing activity will appear here.
                            </p>
                        </div>

                    </div>

                </div>


                <!-- Brewing Tip -->
                <div class="rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/20">

                    <div class="flex items-center gap-3">

                        <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-xl dark:bg-amber-900/40">
                            💡
                        </div>

                        <div>
                            <p class="text-xs font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-400">
                                Brewing Tip
                            </p>

                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Keep good records
                            </h3>
                        </div>

                    </div>

                    <p class="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                        Recording gravity and temperature throughout
                        fermentation makes it easier to understand how
                        your brews are progressing.
                    </p>

                </div>

            </div>

        </section>
    `;
}