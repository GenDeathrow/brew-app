export type HttpMethod =
    | "GET"
    | "POST";

export interface RequestContext {
    method: HttpMethod;
    path: string;
    params: Record<string, string>;
    query: Record<string, string>;
    body?: unknown;
}

export interface Response {
    html?: string;
    redirect?: string;
    init?: () => void;
    destroy?: () => void;
    status?: number;
}

export type RouteHandler = ( request: RequestContext ) => Response | Promise<Response>;

interface Route {
    method: HttpMethod;
    path: string;
    handler: RouteHandler;
}

export class Router {

    private routes: Route[] = [];

    get(path: string, handler: RouteHandler): void {
        this.add("GET", path, handler);
    }

    post(path: string, handler: RouteHandler): void {
        this.add("POST", path, handler);
    }

    private add( method: HttpMethod, path: string, handler: RouteHandler ): void {
        this.routes.push({ method, path, handler, });
    }

    async navigate( path: string, method: HttpMethod = "GET", body?: unknown ): Promise<Response | null> {

        const url = new URL( path, window.location.origin );

        const pathname = url.pathname;

        const route = this.routes.find(route => {
            return (
                route.method === method && this.match(route.path, pathname)
            );
        });

        if (!route) {
            console.error(
                `Route not found: ${method} ${pathname}`
            );

            return null;
        }

        const params = this.getParams(route.path, pathname);

        const query = Object.fromEntries(url.searchParams.entries());

        return await route.handler({
            method,
            path: pathname,
            params,
            query,
            body,
        });
    }

    private match( routePath: string, actualPath: string ): boolean {

        const routeParts = routePath.split("/").filter(Boolean);

        const actualParts = actualPath.split("/").filter(Boolean);

        if (routeParts.length !== actualParts.length) {
            return false;
        }

        return routeParts.every((part, index) => {
            return (
                part.startsWith(":") ||
                part === actualParts[index]
            );
        });
    }

    private getParams( routePath: string, actualPath: string ): Record<string, string> {
        const routeParts =  routePath.split("/").filter(Boolean);
        const actualParts = actualPath.split("/").filter(Boolean);
        const params: Record<string, string> = {};

        routeParts.forEach((part, index) => {

            if (part.startsWith(":")) {
                const name = part.substring(1);
                params[name] = decodeURIComponent(actualParts[index]);
            }
        });

        return params;
    }
}