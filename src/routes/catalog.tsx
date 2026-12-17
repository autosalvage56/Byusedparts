import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

const search = z.object({ category: z.string().optional(), make: z.string().optional() });

export const Route = createFileRoute("/catalog")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Parts Catalog — Byused Parts" },
      { name: "description", content: "Browse our full catalog of OEM and aftermarket auto parts across engines, transmissions, suspension and more — nationwide shipping with expert phone support." },
      { property: "og:title", content: "Parts Catalog — Byused Parts" },
      { property: "og:description", content: "Browse our full catalog of OEM and aftermarket auto parts." },
    ],
  }),
  component: Catalog,
});

function Catalog() {
  const { category, make } = Route.useSearch();
  const filtered = PRODUCTS.filter(
    (p) =>
      (!category || p.category === category) &&
      (!make || `${p.title} ${p.compatibility}`.toLowerCase().includes(make.toLowerCase())),
  );
  const activeCat = CATEGORIES.find((c) => c.slug === category);

  return (
    <div className="px-4 py-12 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Catalog</div>
          <h1 className="mt-2 font-display text-4xl tracking-wider sm:text-6xl">
            {((make ? `${make} ` : "") + (activeCat ? activeCat.name : "All Parts")).toUpperCase()}
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside>
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Categories</div>
            <ul className="mt-3 space-y-1">
              <li>
                <Link to="/catalog" className={`block rounded-sm px-3 py-2 text-sm font-heading uppercase tracking-wider transition-colors ${!category ? "bg-primary/10 text-primary" : "hover:bg-secondary"}`}>
                  All Parts
                </Link>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to="/catalog" search={{ category: c.slug }} className={`block rounded-sm px-3 py-2 text-sm font-heading uppercase tracking-wider transition-colors ${category === c.slug ? "bg-primary/10 text-primary" : "hover:bg-secondary"}`}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <div className="mb-4 text-sm text-muted-foreground">{filtered.length} parts found</div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            {filtered.length === 0 && (
              <div className="rounded-sm border border-border bg-card p-12 text-center">
                <div className="font-display text-3xl tracking-wider text-muted-foreground">NO PARTS LISTED</div>
                <p className="mt-2 text-sm text-muted-foreground">Call us — we may have it in our hard-to-find network.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
