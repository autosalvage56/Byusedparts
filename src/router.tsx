import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

let queryClientSingleton: QueryClient | null = null;

export function getQueryClient(): QueryClient {
  if (!queryClientSingleton) {
    queryClientSingleton = new QueryClient({
      defaultOptions: {
        queries: { staleTime: 60_000 },
      },
    });
  }
  return queryClientSingleton;
}

export function getRouter() {
  const queryClient = getQueryClient();

  // Strip trailing slash so TanStack Router treats "/Byusedparts/" base as "/Byusedparts"
  const rawBase = import.meta.env.BASE_URL ?? "/";
  const basepath = rawBase.endsWith("/") && rawBase !== "/" ? rawBase.slice(0, -1) : rawBase;

  const router = createRouter({
    routeTree,
    basepath,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
