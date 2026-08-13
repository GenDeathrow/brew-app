import type { RequestContext, Response } from "../router/router";
import { dashboard } from "../pages/dashboard";

export async  function index( request: RequestContext ): Promise<Response> {
    return {
        html: dashboard(),
    };
}