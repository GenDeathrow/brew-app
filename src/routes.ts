// import { appLayout } from "./layouts/app-layout";

// import { dashboard } from "./pages/dashboard";
// import { recipes } from "./pages/recipes";
// import { batches } from "./pages/batches";
// import { inventory } from "./pages/inventory";
// import { settings } from "./pages/settings";

// import { calculators} from "./pages/calculators";
// import { abv, initAbv } from "./pages/calculators/abv";
// import { Page } from "./interfaces/Page";

// export const routes: Record<string, Page> = {
//     "/": {
//         render: dashboard,
//     },

//     "/recipes": {
//         render: recipes,
//     },

//     "/batches": {
//         render: batches,
//     },

//     "/inventory": {
//         render: inventory,
//     },

//     "/calculators": {
//         render: calculators,
//     },

//     "/calculators/abv": {
//         render: abv,
//         init: initAbv,
//     },

//     "/settings": {
//         render: settings,
//     },
// };

// export function router() {
//     const path = window.location.hash.substring(1) || "/";

//     const page = routes[path];

//     if (!page) {
//         document.querySelector("#app")!.innerHTML = `
//             <h1>404</h1>
//             <p>Page not found.</p>
//         `;
//         return;
//     }

//     document.querySelector("#app")!.innerHTML = appLayout(page.render());

//     page.init?.();
// }



import { Router } from "./router/router";

import * as DashboardController from "./controllers/DashboardController";

import * as RecipeController from "./controllers/RecipeController"; 

// import * as BatchController from "../controllers/BatchController";

// import * as InventoryController from "../controllers/InventoryController";

import * as CalculatorController from "./controllers/CalculatorController";

// import * as SettingsController from "../controllers/SettingsController";


export function registerRoutes(router: Router): void {

    // Dashboard
    router.get("/", DashboardController.index );

    // Recipes
    router.get( "/recipes", RecipeController.index );

    router.get( "/recipes/create", RecipeController.create );

    // router.get(
    //     "/recipes/:id",
    //     RecipeController.show
    // );

    // router.get(
    //     "/recipes/:id/edit",
    //     RecipeController.edit
    // );

    // router.post(
    //     "/recipes",
    //     RecipeController.store
    // );

    // router.put(
    //     "/recipes/:id",
    //     RecipeController.update
    // );

    // router.delete(
    //     "/recipes/:id",
    //     RecipeController.destroy
    // );


    // // Batches
    // router.get(
    //     "/batches",
    //     BatchController.index
    // );

    // router.get(
    //     "/batches/create",
    //     BatchController.create
    // );

    // router.get(
    //     "/batches/:id",
    //     BatchController.show
    // );

    // router.get(
    //     "/batches/:id/edit",
    //     BatchController.edit
    // );

    // router.post(
    //     "/batches",
    //     BatchController.store
    // );

    // router.put(
    //     "/batches/:id",
    //     BatchController.update
    // );

    // router.delete(
    //     "/batches/:id",
    //     BatchController.destroy
    // );


    // // Inventory
    // router.get(
    //     "/inventory",
    //     InventoryController.index
    // );


    // // Calculators
    router.get("/calculators", CalculatorController.index );

    router.get( "/calculators/abv", CalculatorController.renderAbv );


    // // Settings
    // router.get(
    //     "/settings",
    //     SettingsController.index
    // );
}