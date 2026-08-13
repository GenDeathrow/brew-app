export function settings(): string {
    return `
        <section class="mx-auto max-w-5xl space-y-6">

            <!-- Header -->
            <div>
                <p class="text-xs font-semibold tracking-widest text-gray-500 uppercase">
                    Application
                </p>

                <h2 class="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Settings
                </h2>

                <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Configure your brewery, devices, preferences, and application data.
                </p>
            </div>


            <!-- Brewery Profile -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-amber-100 text-xl dark:bg-amber-900/30">
                            🏠
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Brewery Profile
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Basic information about your brewery.
                            </p>
                        </div>

                    </div>
                </div>


                <div class="space-y-5 p-6">

                    <div class="grid gap-5 sm:grid-cols-2">

                        <div>
                            <label
                                for="brewery-name"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Brewery Name
                            </label>

                            <input
                                id="brewery-name"
                                type="text"
                                placeholder="My Home Brewery"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-900 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-white"
                            />
                        </div>


                        <div>
                            <label
                                for="brewer-name"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Brewer Name
                            </label>

                            <input
                                id="brewer-name"
                                type="text"
                                placeholder="Your Name"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-900 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-white"
                            />
                        </div>

                    </div>


                    <div>
                        <label
                            for="brewery-notes"
                            class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Description
                        </label>

                        <textarea
                            id="brewery-notes"
                            rows="3"
                            placeholder="A little about your brewery..."
                            class="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                   text-gray-900 outline-none focus:border-amber-500 focus:ring-2
                                   focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                   dark:text-white"
                        ></textarea>
                    </div>

                </div>

            </div>


            <!-- Brewing Preferences -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-blue-100 text-xl dark:bg-blue-900/30">
                            ⚙️
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Brewing Preferences
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Defaults used when creating recipes and batches.
                            </p>
                        </div>

                    </div>
                </div>


                <div class="space-y-5 p-6">

                    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <label
                                for="volume-unit"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Volume
                            </label>

                            <select
                                id="volume-unit"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-700 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-gray-200"
                            >
                                <option value="gal">Gallons</option>
                                <option value="l">Liters</option>
                            </select>
                        </div>


                        <div>
                            <label
                                for="weight-unit"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Weight
                            </label>

                            <select
                                id="weight-unit"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-700 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-gray-200"
                            >
                                <option value="lb">Pounds</option>
                                <option value="kg">Kilograms</option>
                                <option value="oz">Ounces</option>
                                <option value="g">Grams</option>
                            </select>
                        </div>


                        <div>
                            <label
                                for="temperature-unit"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Temperature
                            </label>

                            <select
                                id="temperature-unit"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-700 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-gray-200"
                            >
                                <option value="f">Fahrenheit (°F)</option>
                                <option value="c">Celsius (°C)</option>
                            </select>
                        </div>


                        <div>
                            <label
                                for="gravity-unit"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Gravity
                            </label>

                            <select
                                id="gravity-unit"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-700 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-gray-200"
                            >
                                <option value="sg">Specific Gravity</option>
                                <option value="plato">Degrees Plato</option>
                            </select>
                        </div>


                        <div>
                            <label
                                for="date-format"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Date Format
                            </label>

                            <select
                                id="date-format"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
                                       text-gray-700 outline-none focus:border-amber-500 focus:ring-2
                                       focus:ring-amber-500/20 dark:border-gray-600 dark:bg-gray-700
                                       dark:text-gray-200"
                            >
                                <option>MM/DD/YYYY</option>
                                <option>DD/MM/YYYY</option>
                                <option>YYYY-MM-DD</option>
                            </select>
                        </div>


                        <div>
                            <label
                                for="default-batch-size"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Default Batch Size
                            </label>

                            <div class="flex">
                                <input
                                    id="default-batch-size"
                                    type="number"
                                    value="5"
                                    min="0"
                                    step="0.1"
                                    class="min-w-0 flex-1 rounded-l-lg border border-gray-300 bg-white px-3 py-2.5
                                           text-sm text-gray-900 outline-none focus:border-amber-500
                                           focus:ring-2 focus:ring-amber-500/20 dark:border-gray-600
                                           dark:bg-gray-700 dark:text-white"
                                />

                                <span class="flex items-center rounded-r-lg border border-l-0 border-gray-300
                                             bg-gray-50 px-3 text-sm text-gray-500 dark:border-gray-600
                                             dark:bg-gray-700 dark:text-gray-400">
                                    gal
                                </span>
                            </div>
                        </div>

                    </div>

                </div>

            </div>


            <!-- Devices -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                    <div class="flex items-center justify-between gap-4">

                        <div class="flex items-center gap-3">

                            <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                        bg-purple-100 text-xl dark:bg-purple-900/30">
                                🔌
                            </div>

                            <div>
                                <h3 class="font-semibold text-gray-900 dark:text-white">
                                    Devices & Integrations
                                </h3>

                                <p class="text-sm text-gray-500 dark:text-gray-400">
                                    Connect brewing hardware and external services.
                                </p>
                            </div>

                        </div>

                        <a
                            href="#/settings/devices"
                            class="text-sm font-medium text-amber-600 hover:text-amber-700"
                        >
                            Manage
                        </a>

                    </div>
                </div>


                <div class="space-y-3 p-6">

                    <!-- BrewPi -->
                    <div class="flex flex-col gap-4 rounded-lg border border-gray-200 p-4
                                sm:flex-row sm:items-center sm:justify-between
                                dark:border-gray-700">

                        <div class="flex items-center gap-4">

                            <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                        bg-gray-100 text-lg dark:bg-gray-700">
                                🌡️
                            </div>

                            <div>
                                <p class="font-medium text-gray-900 dark:text-white">
                                    BrewPi
                                </p>

                                <p class="text-sm text-gray-500 dark:text-gray-400">
                                    Fermentation temperature controller
                                </p>
                            </div>

                        </div>

                        <span class="inline-flex w-fit items-center gap-2 rounded-full
                                     bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500
                                     dark:bg-gray-700 dark:text-gray-400">

                            <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                            Not Connected

                        </span>

                    </div>


                    <!-- MQTT -->
                    <div class="flex flex-col gap-4 rounded-lg border border-gray-200 p-4
                                sm:flex-row sm:items-center sm:justify-between
                                dark:border-gray-700">

                        <div class="flex items-center gap-4">

                            <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                        bg-gray-100 text-lg dark:bg-gray-700">
                                📡
                            </div>

                            <div>
                                <p class="font-medium text-gray-900 dark:text-white">
                                    MQTT
                                </p>

                                <p class="text-sm text-gray-500 dark:text-gray-400">
                                    Connect sensors and IoT devices
                                </p>
                            </div>

                        </div>

                        <span class="inline-flex w-fit items-center gap-2 rounded-full
                                     bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500
                                     dark:bg-gray-700 dark:text-gray-400">

                            <span class="h-2 w-2 rounded-full bg-gray-400"></span>
                            Not Connected

                        </span>

                    </div>

                </div>

            </div>


            <!-- Notifications -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-yellow-100 text-xl dark:bg-yellow-900/30">
                            🔔
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Notifications
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Choose when Brew App should notify you.
                            </p>
                        </div>

                    </div>
                </div>


                <div class="divide-y divide-gray-200 dark:divide-gray-700">

                    <label class="flex cursor-pointer items-center justify-between gap-4 px-6 py-5">

                        <div>
                            <p class="font-medium text-gray-900 dark:text-white">
                                Fermentation Alerts
                            </p>

                            <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Notify me when fermentation needs attention.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            class="h-5 w-5 rounded border-gray-300 text-amber-600
                                   focus:ring-amber-500"
                        />

                    </label>


                    <label class="flex cursor-pointer items-center justify-between gap-4 px-6 py-5">

                        <div>
                            <p class="font-medium text-gray-900 dark:text-white">
                                Scheduled Tasks
                            </p>

                            <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Notify me about upcoming brewing tasks.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            class="h-5 w-5 rounded border-gray-300 text-amber-600
                                   focus:ring-amber-500"
                        />

                    </label>


                    <label class="flex cursor-pointer items-center justify-between gap-4 px-6 py-5">

                        <div>
                            <p class="font-medium text-gray-900 dark:text-white">
                                Low Inventory
                            </p>

                            <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Notify me when ingredients fall below their minimum level.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            class="h-5 w-5 rounded border-gray-300 text-amber-600
                                   focus:ring-amber-500"
                        />

                    </label>

                </div>

            </div>


            <!-- Data & Backup -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-green-100 text-xl dark:bg-green-900/30">
                            💾
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Data & Backup
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Manage your brewing data.
                            </p>
                        </div>

                    </div>
                </div>


                <div class="grid gap-3 p-6 sm:grid-cols-2">

                    <button
                        type="button"
                        class="flex items-center gap-3 rounded-lg border border-gray-200 p-4 text-left
                               transition hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
                    >
                        <span class="text-xl">📤</span>

                        <span>
                            <span class="block text-sm font-medium text-gray-900 dark:text-white">
                                Export Data
                            </span>

                            <span class="block text-xs text-gray-500 dark:text-gray-400">
                                Export recipes, batches, and inventory.
                            </span>
                        </span>
                    </button>


                    <button
                        type="button"
                        class="flex items-center gap-3 rounded-lg border border-gray-200 p-4 text-left
                               transition hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
                    >
                        <span class="text-xl">📥</span>

                        <span>
                            <span class="block text-sm font-medium text-gray-900 dark:text-white">
                                Import Data
                            </span>

                            <span class="block text-xs text-gray-500 dark:text-gray-400">
                                Restore or import brewing data.
                            </span>
                        </span>
                    </button>


                    <button
                        type="button"
                        class="flex items-center gap-3 rounded-lg border border-gray-200 p-4 text-left
                               transition hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
                    >
                        <span class="text-xl">💾</span>

                        <span>
                            <span class="block text-sm font-medium text-gray-900 dark:text-white">
                                Create Backup
                            </span>

                            <span class="block text-xs text-gray-500 dark:text-gray-400">
                                Save a complete application backup.
                            </span>
                        </span>
                    </button>


                    <button
                        type="button"
                        class="flex items-center gap-3 rounded-lg border border-red-200 p-4 text-left
                               transition hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
                    >
                        <span class="text-xl">🗑️</span>

                        <span>
                            <span class="block text-sm font-medium text-red-600 dark:text-red-400">
                                Reset Application
                            </span>

                            <span class="block text-xs text-gray-500 dark:text-gray-400">
                                Remove all local brewing data.
                            </span>
                        </span>
                    </button>

                </div>

            </div>


            <!-- Appearance -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                    <div class="flex items-center gap-3">

                        <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                    bg-gray-100 text-xl dark:bg-gray-700">
                            🎨
                        </div>

                        <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">
                                Appearance
                            </h3>

                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                Customize how the application looks.
                            </p>
                        </div>

                    </div>
                </div>


                <div class="grid gap-4 p-6 sm:grid-cols-3">

                    <button
                        type="button"
                        class="rounded-lg border-2 border-amber-500 bg-gray-50 p-4 text-center
                               dark:bg-gray-700"
                    >
                        <div class="mb-2 text-2xl">☀️</div>

                        <p class="text-sm font-medium text-gray-900 dark:text-white">
                            Light
                        </p>
                    </button>


                    <button
                        type="button"
                        class="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center
                               hover:border-gray-300 dark:border-gray-600 dark:bg-gray-700"
                    >
                        <div class="mb-2 text-2xl">🌙</div>

                        <p class="text-sm font-medium text-gray-900 dark:text-white">
                            Dark
                        </p>
                    </button>


                    <button
                        type="button"
                        class="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center
                               hover:border-gray-300 dark:border-gray-600 dark:bg-gray-700"
                    >
                        <div class="mb-2 text-2xl">💻</div>

                        <p class="text-sm font-medium text-gray-900 dark:text-white">
                            System
                        </p>
                    </button>

                </div>

            </div>


            <!-- About -->
            <div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            About Brew App
                        </h3>

                        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Version 0.1.0
                        </p>
                    </div>

                    <div class="text-left sm:text-right">
                        <p class="text-xs text-gray-400">
                            Built with Tauri
                        </p>

                        <p class="mt-1 text-xs text-gray-400">
                            © ${new Date().getFullYear()}
                        </p>
                    </div>

                </div>

            </div>


            <!-- Save -->
            <div class="flex items-center justify-end gap-3 pb-6">

                <button
                    type="button"
                    class="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium
                           text-gray-700 shadow-sm hover:bg-gray-50
                           dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    class="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white
                           shadow-sm hover:bg-amber-700"
                >
                    Save Changes
                </button>

            </div>

        </section>
    `;
}