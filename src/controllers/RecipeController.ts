import type { RequestContext, Response } from "../router/router";
import { recipes, initRecipes } from "../pages/recipes/index";



export async function index( request: RequestContext ): Promise<Response> {
    return {
        html: await recipes(),
        init: initRecipes,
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
