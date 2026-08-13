import {
  calculateAbv,
  calculateAttenuation
} from "../../services/calculators/abv";

export function abv(): string {
  return `
        <section class="mx-auto max-w-5xl space-y-6">

            <!-- Header -->
            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <a
                        href="#/calculators"
                        class="text-sm font-medium text-amber-600 hover:text-amber-700"
                    >
                        ← Calculators
                    </a>

                    <h2 class="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        ABV Calculator
                    </h2>

                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Calculate alcohol by volume from your original and final gravity.
                    </p>
                </div>
            </div>


            <!-- Calculator -->
            <div class="grid gap-6 lg:grid-cols-5">

                <!-- Inputs -->
                <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                            lg:col-span-3 dark:border-gray-700 dark:bg-gray-800">

                    <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">

                        <div class="flex items-center gap-3">
                            <div class="flex h-10 w-10 items-center justify-center rounded-lg
                                        bg-amber-100 text-xl dark:bg-amber-900/30">
                                🍺
                            </div>

                            <div>
                                <h3 class="font-semibold text-gray-900 dark:text-white">
                                    Gravity Readings
                                </h3>

                                <p class="text-sm text-gray-500 dark:text-gray-400">
                                    Enter the gravity before and after fermentation.
                                </p>
                            </div>
                        </div>

                    </div>


                    <div class="space-y-6 p-6">

                        <!-- Original Gravity -->
                        <div>
                            <label
                                for="abv-og"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Original Gravity (OG)
                            </label>

                            <div class="relative">
                                <input
                                    id="abv-og"
                                    type="number"
                                    step="0.001"
                                    min="0.900"
                                    max="2.000"
                                    value="1.060"
                                    placeholder="1.060"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3
                                           text-lg font-medium text-gray-900 outline-none
                                           focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                                           dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                Gravity measured before fermentation begins.
                            </p>
                        </div>


                        <!-- Final Gravity -->
                        <div>
                            <label
                                for="abv-fg"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Final Gravity (FG)
                            </label>

                            <div class="relative">
                                <input
                                    id="abv-fg"
                                    type="number"
                                    step="0.001"
                                    min="0.900"
                                    max="1.200"
                                    placeholder="1.010"
                                    value="1.010"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3
                                           text-lg font-medium text-gray-900 outline-none
                                           focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                                           dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                Gravity measured after fermentation is complete.
                            </p>
                        </div>


                        <!-- Formula -->
                        <div>
                            <label
                                for="abv-formula"
                                class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                            >
                                Calculation Formula
                            </label>

                            <select
                                id="abv-formula"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-3
                                       text-sm text-gray-700 outline-none
                                       focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20
                                       dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
                            >
                                <option value="standard">
                                    Standard — (OG - FG) * 131.25
                                </option>

                                <option value="alternate">
                                    Alternate — (OG - FG) * 133
                                </option>
                            </select>

                            <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                The standard formula is suitable for most home brewing calculations.
                            </p>
                        </div>


                        <!-- Calculate -->
                        <button
                            id="calculate-abv"
                            type="button"
                            class="w-full rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold
                                   text-white shadow-sm transition hover:bg-amber-700
                                   focus:outline-none focus:ring-2 focus:ring-amber-500
                                   focus:ring-offset-2"
                        >
                            Calculate ABV
                        </button>

                    </div>

                </div>


                <!-- Result -->
                <div class="rounded-xl border border-amber-200 bg-amber-50 shadow-sm
                            lg:col-span-2 dark:border-amber-900/50 dark:bg-amber-950/20">

                    <div class="border-b border-amber-200 px-6 py-5 dark:border-amber-900/50">

                        <p class="text-xs font-semibold tracking-widest text-amber-700 uppercase
                                  dark:text-amber-400">
                            Result
                        </p>

                        <h3 class="mt-1 font-semibold text-gray-900 dark:text-white">
                            Alcohol by Volume
                        </h3>

                    </div>


                    <div class="flex min-h-80 flex-col items-center justify-center p-6 text-center">

                        <div class="flex h-24 w-24 items-center justify-center rounded-full
                                    border-8 border-amber-200 bg-white text-2xl font-bold
                                    text-amber-700 shadow-sm
                                    dark:border-amber-900 dark:bg-gray-800 dark:text-amber-400">

                            <span id="abv-result">
                                —
                            </span>

                        </div>

                        <p class="mt-5 text-sm font-medium text-gray-600 dark:text-gray-300">
                            Estimated ABV
                        </p>

                        <p
                            id="abv-description"
                            class="mt-2 max-w-xs text-sm text-gray-500 dark:text-gray-400"
                        >
                            Enter your original and final gravity to calculate alcohol content.
                        </p>

                    </div>

                </div>

            </div>


            <!-- Calculation Details -->
            <div class="rounded-xl border border-gray-200 bg-white shadow-sm
                        dark:border-gray-700 dark:bg-gray-800">

                <div class="border-b border-gray-200 px-6 py-5 dark:border-gray-700">

                    <h3 class="font-semibold text-gray-900 dark:text-white">
                        Calculation Details
                    </h3>

                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        See how the result was calculated.
                    </p>

                </div>


                <div class="grid gap-6 p-6 sm:grid-cols-3">

                    <div>
                        <p class="text-xs font-medium uppercase tracking-wide text-gray-500">
                            Original Gravity
                        </p>

                        <p
                            id="abv-display-og"
                            class="mt-1 text-xl font-semibold text-gray-900 dark:text-white"
                        >
                            —
                        </p>
                    </div>


                    <div>
                        <p class="text-xs font-medium uppercase tracking-wide text-gray-500">
                            Final Gravity
                        </p>

                        <p
                            id="abv-display-fg"
                            class="mt-1 text-xl font-semibold text-gray-900 dark:text-white"
                        >
                            —
                        </p>
                    </div>


                    <div>
                        <p class="text-xs font-medium uppercase tracking-wide text-gray-500">
                            Apparent Attenuation
                        </p>

                        <p
                            id="abv-attenuation"
                            class="mt-1 text-xl font-semibold text-gray-900 dark:text-white"
                        >
                            —
                        </p>
                    </div>

                </div>


                <div class="border-t border-gray-200 px-6 py-5 dark:border-gray-700">

                    <p class="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Formula
                    </p>

                    <code
                        id="abv-formula-display"
                        class="mt-2 block rounded-lg bg-gray-100 px-4 py-3 text-sm
                               text-gray-700 dark:bg-gray-900 dark:text-gray-300"
                    >
                        (OG - FG) * 131.25
                    </code>

                </div>

            </div>


            <!-- Reference -->
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-6
                        dark:border-blue-900/50 dark:bg-blue-950/20">

                <div class="flex gap-4">

                    <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg
                                bg-blue-100 text-lg dark:bg-blue-900/40">
                        💡
                    </div>

                    <div>

                        <h3 class="font-semibold text-gray-900 dark:text-white">
                            About ABV
                        </h3>

                        <p class="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                            ABV estimates how much ethanol is present in your finished beverage.
                            The calculation uses the difference between your original gravity
                            and final gravity.
                        </p>

                        <p class="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                            For the most accurate results, use gravity readings corrected for
                            your hydrometer or refractometer's temperature and measurement method.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    `;
}

export function initAbv(): void {
  const ogInput = document.querySelector<HTMLInputElement>("#abv-og");
  const fgInput = document.querySelector<HTMLInputElement>("#abv-fg");
  const formulaInput = document.querySelector<HTMLSelectElement>("#abv-formula");
  const calculateButton = document.querySelector<HTMLButtonElement>("#calculate-abv");
  const result = document.querySelector<HTMLElement>("#abv-result");
  const description = document.querySelector<HTMLElement>("#abv-description");
  const displayOg = document.querySelector<HTMLElement>("#abv-display-og");
  const displayFg = document.querySelector<HTMLElement>("#abv-display-fg");
  const attenuation = document.querySelector<HTMLElement>("#abv-attenuation");
  const formulaDisplay = document.querySelector<HTMLElement>("#abv-formula-display");


  calculateButton?.addEventListener("click", () => {

    const og = Number(ogInput?.value);
    const fg = Number(fgInput?.value);

    if (!og || !fg) {
      return;
    }

    if (fg >= og) {
      if (description) {
        description.textContent =
          "Final gravity must be lower than original gravity.";
      }

      if (result) {
        result.textContent = "—";
      }

      return;
    }


    const formula = formulaInput?.value ?? "standard";

    const multiplier = formula === "alternate" ? 133 : 131.25;

    const abvValue = calculateAbv(og, fg, multiplier);

    const attenuationValue = calculateAttenuation(og, fg);

    // Results
    if (result) result.textContent = `${abvValue.toFixed(2)}%`;


    if (displayOg) displayOg.textContent = og.toFixed(3);

    if (displayFg) displayFg.textContent = fg.toFixed(3);

    if (attenuation) attenuation.textContent = `${attenuationValue.toFixed(1)}%`;

    if (formulaDisplay) formulaDisplay.textContent = formula === "alternate" ? "(OG - FG) * 133" : "(OG - FG) * 131.25";

    if (description) description.textContent = `Your estimated alcohol content is ${abvValue.toFixed(2)}% ABV.`;
  });
}