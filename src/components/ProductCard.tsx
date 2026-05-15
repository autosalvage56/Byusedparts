import { Link } from "@tanstack/react-router";
import { Phone, ShoppingCart } from "lucide-react";
import { Product, CATEGORY_FALLBACK } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { PHONE_HREF } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const fallback = CATEGORY_FALLBACK[product.category];

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-sm border border-border bg-card red-glow-hover">
      <Link to="/product/$id" params={{ id: product.id }} className="relative aspect-square overflow-hidden bg-background">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (fallback && img.src !== fallback) img.src = fallback;
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <span className="rounded-sm bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
            {product.condition}
          </span>
          <span className={`rounded-sm border px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ${
            product.stock === "In Stock"
              ? "border-green-500/40 bg-green-500/10 text-green-400"
              : "border-yellow-500/40 bg-yellow-500/10 text-yellow-400"
          }`}>
            {product.stock}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="font-heading text-base font-semibold leading-tight transition-colors hover:text-primary">
            {product.title}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{product.compatibility}</p>

        <div className="mt-3 flex items-baseline justify-between">
          <div className="font-display text-2xl tracking-wider text-gradient-red">
            {product.price ? `$${product.price.toLocaleString("en-US")}` : "Call"}
          </div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">SKU {product.sku.slice(-6)}</div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={() => add({ id: product.id, title: product.title, image: product.image, price: product.price, compatibility: product.compatibility })}
            className="flex items-center justify-center gap-1.5 rounded-sm border border-border bg-secondary px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
          >
            <ShoppingCart className="h-3.5 w-3.5" /> Add
          </button>
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-1.5 rounded-sm bg-primary px-3 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-glow"
          >
            <Phone className="h-3.5 w-3.5" /> Call
          </a>
        </div>
      </div>
    </div>
  );
}
