export function batches(): string {
    return `
        <section class="mx-auto max-w-7xl space-y-6">

            <!-- Header -->
            <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p class="text-xs font-semibold tracking-widest text-amber-600 uppercase">
                        Brew Journal
                    </p>

                    <h2 class="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Batches
                    </h2>

                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Track your brews from brew day through fermentation and packaging.
                    </p>
                </div>

                <a
                    href="#/batches/new"
                    class="inline-flex items-center justify-center rounded-lg bg-amber-600 px-4 py-2.5
                           text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
                >
                    🍺 Start New Batch
                </a>
            </div>


            <!-- Stats -->
            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <!-- Active -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-amber-100 text-xl dark:bg-amber-900/30">
                            🍺
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Active
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Currently brewing
                            </p>
                        </div>

                    </div>
                </div>


                <!-- Fermenting -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-purple-100 text-xl dark:bg-purple-900/30">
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
                                In fermentation
                            </p>
                        </div>

                    </div>
                </div>


                <!-- Conditioning -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-blue-100 text-xl dark:bg-blue-900/30">
                            🫙
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Conditioning
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Conditioning / aging
                            </p>
                        </div>

                    </div>
                </div>


                <!-- Completed -->
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex items-center gap-4">

                        <div class="flex h-12 w-12 items-center justify-center rounded-lg
                                    bg-green-100 text-xl dark:bg-green-900/30">
                            ✓
                        </div>

                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Completed
                            </p>

                            <p class="text-2xl font-bold text-gray-900 dark:text-white">
                                0
                            </p>

                            <p class="text-xs text-gray-400">
                                Finished batches
                            </p>
                        </div>

                    </div>
                </div>

            </div>


            <!-- Filters -->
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
                            placeholder="Search batches..."
                            class="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm
                                   text-gray-900 outline-none transition
                                   focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                                   dark:border-gray-600 dark:bg-gray-700 dark:text-white
                                   dark:placeholder-gray-400"
                        />

                    </div>


                    <!-- Status -->
                    <select
                        class="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700
                               outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                               dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                    >
                        <option value="">All Statuses</option>
                        <option value="planned">Planned</option>
                        <option value="brewing">Brewing</option>
                        <option value="fermenting">Fermenting</option>
                        <option value="conditioning">Conditioning</option>
                        <option value="packaged">Packaged</option>
                        <option value="completed">Completed</option>
                    </select>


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
                        <option>Newest First</option>
                        <option>Oldest First</option>
                        <option>Name</option>
                        <option>Status</option>
                    </select>

                </div>

            </div>


            <!-- Active Batches -->
            <div>

                <div class="mb-4 flex items-center justify-between">

                    <div>
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Active Batches
                        </h3>

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Batches currently in progress
                        </p>
                    </div>

                </div>


                <!-- Empty State -->
                <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">

                        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-full
                                    bg-amber-100 text-4xl dark:bg-amber-900/30">
                            🍺
                        </div>

                        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                            No active batches
                        </h3>

                        <p class="mt-2 max-w-lg text-sm leading-6 text-gray-500 dark:text-gray-400">
                            Once you start a batch, you'll be able to track brew day,
                            fermentation, gravity, temperature, and progress right here.
                        </p>

                        <a
                            href="#/batches/new"
                            class="mt-6 inline-flex items-center justify-center rounded-lg bg-amber-600
                                   px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
                        >
                            Start Your First Batch
                        </a>

                    </div>

                </div>

            </div>


            <!-- Recent Batches -->
            <div>

                <div class="mb-4 flex items-center justify-between">

                    <div>
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Recent Batches
                        </h3>

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Your latest brewing history
                        </p>
                    </div>

                </div>


                <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="flex min-h-48 flex-col items-center justify-center px-6 py-10 text-center">

                        <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-full
                                    bg-gray-100 text-xl dark:bg-gray-700">
                            📋
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            No batch history
                        </h4>

                        <p class="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">
                            Completed batches will appear here so you can review
                            your brew history and compare results.
                        </p>

                    </div>

                </div>

            </div>


            <!-- Batch Tracking Features -->
            <div>

                <div class="mb-4">
                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Batch Tracking
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Everything you can record for a batch.
                    </p>
                </div>


                <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                                dark:border-gray-700 dark:bg-gray-800">

                        <div class="mb-3 text-2xl">
                            🌡️
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Temperature
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Track fermentation temperature over time.
                        </p>

                    </div>


                    <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                                dark:border-gray-700 dark:bg-gray-800">

                        <div class="mb-3 text-2xl">
                            ⚖️
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Gravity
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Record gravity readings and monitor attenuation.
                        </p>

                    </div>


                    <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                                dark:border-gray-700 dark:bg-gray-800">

                        <div class="mb-3 text-2xl">
                            📈
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Fermentation
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Visualize fermentation progress and trends.
                        </p>

                    </div>


                    <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm
                                dark:border-gray-700 dark:bg-gray-800">

                        <div class="mb-3 text-2xl">
                            🔌
                        </div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Devices
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Connect BrewPi, sensors, and other brewing hardware.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    `;
}