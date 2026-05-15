import type { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
} from "@tanstack/react-router";

import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="font-display text-7xl tracking-wider text-primary sm:text-8xl">404</div>
        <h2 className="mt-4 font-heading text-xl font-semibold uppercase tracking-widest sm:text-2xl">
          Part Not Found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page is out of stock. Try heading back home.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-sm bg-primary px-6 py-3 font-display tracking-wider text-primary-foreground hover:bg-primary-glow"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl tracking-wider text-primary sm:text-3xl">Something Broke</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-sm bg-primary px-6 py-3 font-display tracking-wider text-primary-foreground"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Byused Parts \u2014 Premium OEM & Aftermarket Auto Parts" },
      {
        name: "description",
        content:
          "Quality engines, transmissions, suspension and interior auto parts for every major brand. Phone-direct ordering with expert specialists \u2014 nationwide shipping.",
      },
      { name: "theme-color", content: "#DC2626" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  return (
    <CartProvider>
      <HeadContent />
      <div className="flex min-h-screen flex-col overflow-x-hidden">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
