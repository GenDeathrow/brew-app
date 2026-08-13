import type { RequestContext, Response } from "../router/router";
import { calculators } from "../pages/calculators/index";
import { abv, initAbv } from "../pages/calculators/abv";


export async function index( request: RequestContext ): Promise<Response> {
    return {
        html: calculators(),
    };
}

export async function renderAbv( request: RequestContext ): Promise<Response> {
    return {
        html: abv(),
        init: initAbv,
    };
}