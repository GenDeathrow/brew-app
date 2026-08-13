import type { RequestContext, Response } from "../router/router";
import { recipes, initRecipes } from "../pages/recipes/index";
import { showRecipe as recipe } from "../pages/recipes/show";

export async function index( request: RequestContext ): Promise<Response> {
    return {
        html: await recipes(),
        init: initRecipes,
    };
}


export async function show( request: RequestContext ): Promise<Response> {

    const id = request.params.id;

    if (!id) {
        return {
            redirect: "/recipes"
        };
    }

    const html = await recipe(id);

    if (!html) {
        return {
            html: `
                <section class="mx-auto max-w-4xl py-12">
                    <div class="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm
                                dark:border-gray-700 dark:bg-gray-800">

                        <div class="text-4xl">
                            📖
                        </div>

                        <h2 class="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                            Recipe Not Found
                        </h2>

                        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            The recipe you're looking for doesn't exist.
                        </p>

                        <a
                            href="#/recipes"
                            class="mt-6 inline-flex items-center rounded-lg bg-amber-600
                                   px-4 py-2.5 text-sm font-semibold text-white
                                   hover:bg-amber-700"
                        >
                            ← Back to Recipes
                        </a>

                    </div>
                </section>
            `
        };
    }

    return {
        html
    };
}

export async function create( request: RequestContext ): Promise<Response> {
    return {
        html: await recipes(),
        init: initRecipes,
    };
}

export async function edit( request: RequestContext ): Promise<Response> {
    return {
        html: await recipes(),
        init: initRecipes,
    };
}

export async function destroy(request: RequestContext ): Promise<Response> {
    
    return {
        html: await recipes(),
        init: initRecipes,
    };
}

//post request to add a new recipe
export function addRecipe(request: RequestContext): Response {

    if(request.method !== "POST" || !request.body) {
        return {
            status: 400,
            html: "Invalid request"
        };
    }

    // Handle the form submission and add the new recipe to the database or data structure
    // You can access the form data from request.body
    
    return {
        redirect: "/recipes", // Redirect to the recipes page after adding the new recipe
    };
}
