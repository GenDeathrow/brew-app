export function calculators(): string {
    return `
        <section class="mx-auto max-w-7xl space-y-6">

            <!-- Header -->
            <div>
                <p class="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                    Brewing Tools
                </p>

                <h2 class="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Calculators
                </h2>

                <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Quick calculations for brewing, fermentation, and recipe planning.
                </p>
            </div>


            <!-- Featured Calculators -->
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                <!-- ABV -->
                <a
                    href="#/calculators/abv"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                           hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >
                    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg
                                bg-amber-100 text-2xl dark:bg-amber-900/30">
                        🍺
                    </div>

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        ABV Calculator
                    </h3>

                    <p class="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400">
                        Calculate alcohol by volume from original and final gravity.
                    </p>

                    <div class="mt-4 text-sm font-medium text-amber-600">
                        Open calculator →
                    </div>
                </a>


                <!-- Gravity -->
                <a
                    href="#/calculators/gravity"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                           hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >
                    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg
                                bg-blue-100 text-2xl dark:bg-blue-900/30">
                        ⚖️
                    </div>

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Gravity Calculator
                    </h3>

                    <p class="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400">
                        Convert between specific gravity, Plato, points, and attenuation.
                    </p>

                    <div class="mt-4 text-sm font-medium text-blue-600">
                        Open calculator →
                    </div>
                </a>


                <!-- Priming -->
                <a
                    href="#/calculators/priming"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                           hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >
                    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg
                                bg-purple-100 text-2xl dark:bg-purple-900/30">
                        🫧
                    </div>

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Priming Sugar
                    </h3>

                    <p class="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400">
                        Calculate the amount of priming sugar needed for carbonation.
                    </p>

                    <div class="mt-4 text-sm font-medium text-purple-600">
                        Open calculator →
                    </div>
                </a>


                <!-- Dilution -->
                <a
                    href="#/calculators/dilution"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                           hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >
                    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg
                                bg-green-100 text-2xl dark:bg-green-900/30">
                        💧
                    </div>

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Dilution
                    </h3>

                    <p class="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400">
                        Calculate how much water to add when adjusting gravity or volume.
                    </p>

                    <div class="mt-4 text-sm font-medium text-green-600">
                        Open calculator →
                    </div>
                </a>


                <!-- Pitching Rate -->
                <a
                    href="#/calculators/yeast"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                           hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >
                    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg
                                bg-orange-100 text-2xl dark:bg-orange-900/30">
                        🧫
                    </div>

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Yeast Pitching
                    </h3>

                    <p class="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400">
                        Estimate yeast requirements and pitching rates.
                    </p>

                    <div class="mt-4 text-sm font-medium text-orange-600">
                        Open calculator →
                    </div>
                </a>


                <!-- Strike Water -->
                <a
                    href="#/calculators/mash"
                    class="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                           hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md
                           dark:border-gray-700 dark:bg-gray-800"
                >
                    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg
                                bg-red-100 text-2xl dark:bg-red-900/30">
                        🌡️
                    </div>

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Mash Water
                    </h3>

                    <p class="mt-2 text-sm leading-5 text-gray-500 dark:text-gray-400">
                        Calculate strike temperature, mash water, and infusion adjustments.
                    </p>

                    <div class="mt-4 text-sm font-medium text-red-600">
                        Open calculator →
                    </div>
                </a>

            </div>


            <!-- Quick Calculator -->
            <div class="grid gap-6 lg:grid-cols-3">

                <!-- ABV Quick Calculator -->
                <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                            lg:col-span-2 dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">

                        <div class="flex items-center gap-3">

                            <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                        bg-amber-100 text-lg dark:bg-amber-900/30">
                                🍺
                            </div>

                            <div>
                                <h3 class="font-semibold text-gray-900 dark:text-white">
                                    Quick ABV Calculator
                                </h3>

                                <p class="text-sm text-gray-500 dark:text-gray-400">
                                    Calculate alcohol content instantly.
                                </p>
                            </div>

                        </div>

                    </div>


                    <div class="p-6">

                        <div class="grid gap-5 sm:grid-cols-2">

                            <div>
                                <label
                                    for="quick-og"
                                    class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                                >
                                    Original Gravity
                                </label>

                                <input
                                    id="quick-og"
                                    type="number"
                                    step="0.001"
                                    placeholder="1.060"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5
                                           text-sm text-gray-900 outline-none focus:border-amber-500
                                           focus:ring-2 focus:ring-amber-500/20 dark:border-gray-600
                                           dark:bg-gray-700 dark:text-white"
                                />
                            </div>


                            <div>
                                <label
                                    for="quick-fg"
                                    class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                                >
                                    Final Gravity
                                </label>

                                <input
                                    id="quick-fg"
                                    type="number"
                                    step="0.001"
                                    placeholder="1.010"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5
                                           text-sm text-gray-900 outline-none focus:border-amber-500
                                           focus:ring-2 focus:ring-amber-500/20 dark:border-gray-600
                                           dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                        </div>


                        <div class="mt-6 flex items-center justify-between rounded-lg bg-gray-50 p-5
                                    dark:bg-gray-700/50">

                            <div>
                                <p class="text-sm text-gray-500 dark:text-gray-400">
                                    Estimated ABV
                                </p>

                                <p
                                    id="quick-abv-result"
                                    class="mt-1 text-3xl font-bold text-gray-900 dark:text-white"
                                >
                                    —
                                </p>
                            </div>

                            <span class="text-2xl">
                                %
                            </span>

                        </div>

                    </div>

                </div>


                <!-- Common Conversions -->
                <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                            dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-5">

                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Common Conversions
                        </h3>

                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Handy brewing references.
                        </p>

                    </div>


                    <div class="divide-y divide-gray-200 dark:divide-gray-700">

                        <div class="flex items-center justify-between px-6 py-4">
                            <span class="text-sm text-gray-600 dark:text-gray-300">
                                1 gallon
                            </span>

                            <span class="text-sm font-medium text-gray-900 dark:text-white">
                                3.785 L
                            </span>
                        </div>


                        <div class="flex items-center justify-between px-6 py-4">
                            <span class="text-sm text-gray-600 dark:text-gray-300">
                                1 pound
                            </span>

                            <span class="text-sm font-medium text-gray-900 dark:text-white">
                                453.6 g
                            </span>
                        </div>


                        <div class="flex items-center justify-between px-6 py-4">
                            <span class="text-sm text-gray-600 dark:text-gray-300">
                                1 ounce
                            </span>

                            <span class="text-sm font-medium text-gray-900 dark:text-white">
                                28.35 g
                            </span>
                        </div>


                        <div class="flex items-center justify-between px-6 py-4">
                            <span class="text-sm text-gray-600 dark:text-gray-300">
                                68°F
                            </span>

                            <span class="text-sm font-medium text-gray-900 dark:text-white">
                                20°C
                            </span>
                        </div>

                    </div>

                </div>

            </div>


            <!-- Recipe Calculators -->
            <div>

                <div class="mb-4">

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Recipe Calculators
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Tools for planning your next brew.
                    </p>

                </div>


                <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <a
                        href="#/calculators/ibu"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-green-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">🌿</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            IBU Calculator
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Estimate bitterness from hop additions.
                        </p>
                    </a>


                    <a
                        href="#/calculators/color"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-orange-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">🎨</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Color Calculator
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Estimate beer color from your grain bill.
                        </p>
                    </a>


                    <a
                        href="#/calculators/efficiency"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">📊</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Efficiency
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Calculate mash and brewhouse efficiency.
                        </p>
                    </a>


                    <a
                        href="#/calculators/strike"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-red-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">🔥</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Strike Water
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Determine the water temperature for your mash.
                        </p>
                    </a>

                </div>

            </div>


            <!-- Mead & Wine -->
            <div>

                <div class="mb-4">

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Wine & Mead Calculators
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Tools for higher gravity and fruit-based fermentation.
                    </p>

                </div>


                <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <a
                        href="#/calculators/honey"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-yellow-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">🍯</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Honey & Mead
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Estimate honey requirements and potential gravity.
                        </p>
                    </a>


                    <a
                        href="#/calculators/sugar"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-purple-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">🧪</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Sugar Addition
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Calculate sugar additions to adjust gravity.
                        </p>
                    </a>


                    <a
                        href="#/calculators/acid"
                        class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition
                               hover:border-red-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <div class="mb-3 text-2xl">🧫</div>

                        <h4 class="font-semibold text-gray-900 dark:text-white">
                            Acid Adjustment
                        </h4>

                        <p class="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                            Plan acid additions for wine and fruit fermentations.
                        </p>
                    </a>

                </div>

            </div>


            <!-- Tip -->
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-6
                        dark:border-blue-900/50 dark:bg-blue-950/20">

                <div class="flex gap-4">

                    <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg
                                bg-blue-100 text-lg dark:bg-blue-900/40">
                        💡
                    </div>

                    <div>
                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            Calculators are available throughout the app
                        </h3>

                        <p class="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                            These tools can also be accessed directly from recipes and batches.
                            For example, you can calculate ABV directly from a batch's gravity
                            readings without leaving the batch page.
                        </p>
                    </div>

                </div>

            </div>

        </section>
    `;
}