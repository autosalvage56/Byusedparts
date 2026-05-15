import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Phone, ShoppingCart, ShieldCheck, Truck, Wrench, Check } from "lucide-react";
import { PRODUCTS, PHONE, PHONE_HREF, CATEGORY_FALLBACK } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.title} — Byused Parts` },
      { name: "description", content: loaderData?.product.description ?? "" },
      { property: "og:title", content: loaderData?.product.title ?? "" },
      { property: "og:description", content: loaderData?.product.description ?? "" },
      { property: "og:image", content: loaderData?.product.image ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="px-4 py-20 text-center">
      <div className="font-display text-6xl text-primary">404</div>
      <p className="mt-2">Part not found.</p>
      <Link to="/catalog" className="mt-4 inline-block text-primary underline">Back to catalog</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [zoom, setZoom] = useState(false);

  return (
    <div className="px-4 py-12 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/catalog" className="hover:text-primary">Catalog</Link> / {product.title}
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div
              className="relative aspect-square overflow-hidden rounded-sm border border-border bg-card cursor-zoom-in"
              onClick={() => setZoom(!zoom)}
            >
              <img
                src={product.image}
                alt={product.title}
                onError={(e) => {
                  const img = e.currentTarget;
                  const fb = CATEGORY_FALLBACK[product.category];
                  if (fb && img.src !== fb) img.src = fb;
                }}
                className={`h-full w-full object-cover transition-transform duration-500 ${zoom ? "scale-150" : "scale-100"}`}
              />
              <div className="absolute left-3 top-3 rounded-sm bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                {product.condition}
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-primary">SKU {product.sku}</div>
            <h1 className="mt-2 font-display text-4xl leading-tight tracking-wider sm:text-5xl">{product.title.toUpperCase()}</h1>

            <div className="mt-6 flex items-baseline gap-3">
              <div className="font-display text-5xl tracking-wider text-gradient-red">
                {product.price ? `$${product.price.toLocaleString("en-US")}` : "Call for Price"}
              </div>
              <span className="rounded-sm border border-green-500/40 bg-green-500/10 px-2 py-1 text-xs font-bold uppercase tracking-widest text-green-400">
                {product.stock}
              </span>
            </div>

            <div className="mt-6 space-y-3 rounded-sm border border-border bg-card p-5">
              <div className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div><span className="font-bold">Compatibility:</span> {product.compatibility}</div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div><span className="font-bold">Warranty:</span> {product.warranty}</div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Truck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div><span className="font-bold">Shipping:</span> Nationwide, 2–6 business days</div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Wrench className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div><span className="font-bold">Fitment:</span> Confirmed by specialist before ship</div>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => add({ id: product.id, title: product.title, image: product.image, price: product.price, compatibility: product.compatibility })}
                className="flex items-center justify-center gap-2 rounded-sm border border-border bg-secondary px-6 py-4 font-display text-lg tracking-wider transition-colors hover:border-primary hover:text-primary"
              >
                <ShoppingCart className="h-4 w-4" /> ADD TO CART
              </button>
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-4 font-display text-lg tracking-wider text-primary-foreground transition-all hover:bg-primary-glow red-glow"
              >
                <Phone className="h-4 w-4" /> CALL TO ORDER
              </a>
            </div>

            <div className="mt-4 rounded-sm border border-primary/30 bg-primary/5 p-4 text-sm text-muted-foreground">
              <span className="font-bold text-primary">No online checkout.</span> All orders are placed by phone with our parts specialists for guaranteed fitment. Call <a href={PHONE_HREF} className="font-bold text-primary underline">{PHONE}</a>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
