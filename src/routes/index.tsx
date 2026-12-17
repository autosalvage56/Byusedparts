import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Phone, Search, ShieldCheck, Truck, Wrench, PackageCheck, Zap, Star, ArrowRight, CheckCircle2, Gauge, Cog, Sofa, Sparkles, Disc3, BatteryCharging, CircleDot, Flame, TrendingUp, Award, Headphones, Leaf, HeartHandshake, Quote } from "lucide-react";
import heroEngine from "@/assets/products/Ford-Expedition-Engine.webp";
import imgTrans from "@/assets/products/6l80-Transmission.webp";
import imgShocks from "@/assets/products/shock-absorbers.jpg";
import imgPlugs from "@/assets/products/spark-plugs.jpg";
import imgBattery from "@/assets/products/battery.jpg";
import imgAir from "@/assets/products/air-filter.jpg";
import imgCabin from "@/assets/products/cabin-filter.jpg";
import imgCRV from "@/assets/products/Honda-CRV-Engine.webp";
import { CATEGORIES, BRANDS, PRODUCTS, TESTIMONIALS, PHONE, PHONE_HREF, CATEGORY_FALLBACK } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

const CATEGORY_ICONS: Record<string, typeof Cog> = {
  engines: Cog,
  transmissions: Gauge,
  other: Wrench,
};
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Byused Parts — Premium OEM & Aftermarket Auto Parts" },
      { name: "description", content: "Quality engines, transmissions, and auto parts for every major brand. Phone-direct ordering with expert parts specialists." },
      { property: "og:title", content: "Byused Parts — OEM & Aftermarket Auto Parts" },
      { property: "og:description", content: "Find tested engines, transmissions, suspension, and interior parts for major vehicle brands." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <BrandsStrip />
      <CategoriesSection />
      <FeaturedProducts />
      <CommitmentSection />
      <WhyChooseUs />
      <NeedPartCTA />
      <Testimonials />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 hidden grid-cols-3 gap-0 opacity-30 lg:grid">
          {[imgCRV, imgTrans, imgShocks, imgPlugs, heroEngine, imgBattery].map((src, i) => (
            <img key={i} src={src} alt="" aria-hidden className="h-full w-full object-cover" />
          ))}
        </div>
        {/* Diagonal red wedge accent */}
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[62%]"
          style={{
            background:
              "linear-gradient(100deg, oklch(0.10 0.005 250) 0%, oklch(0.13 0.005 250 / 0.97) 45%, oklch(0.13 0.005 250 / 0.85) 70%, transparent 100%)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.6) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.6) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at 30% 50%, black 30%, transparent 75%)",
          }}
        />
        {/* Red glow blob */}
        <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute right-10 top-10 h-[260px] w-[260px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute inset-0 scanline opacity-20" />
        {/* Bottom fade for clean section break */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-12 pt-6 sm:pt-8 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-16 lg:pt-10">
        {/* LEFT — Copy */}
        <div className="relative z-10 lg:col-span-7 animate-fade-up">
          {/* Headline — outlined + filled mixed lettering */}
          <div className="relative pl-5 sm:pl-7">
            <span className="absolute left-0 top-2 bottom-3 w-[3px] bg-primary" />
            {/* Big ghost numeral behind */}
            <span
              aria-hidden
              className="pointer-events-none absolute -left-2 -top-6 select-none font-display text-[10rem] leading-none tracking-tighter text-primary/[0.06] sm:text-[14rem] lg:text-[18rem]"
            >
              ··
            </span>
            <h1 className="relative font-display leading-[0.82] tracking-wider">
              <span className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <span
                  className="text-6xl text-transparent sm:text-7xl lg:text-[7.5rem]"
                  style={{
                    WebkitTextStroke: "2px oklch(0.58 0.22 25)",
                  }}
                >
                  QUALITY
                </span>
                <span className="relative text-6xl sm:text-7xl lg:text-[7.5rem]">
                  <span className="text-gradient-red">USED PARTS</span>
                  <span className="absolute -bottom-1 left-0 h-1.5 w-[50%] bg-primary" />
                </span>
              </span>
              <span className="mt-4 flex items-center gap-3 font-display text-xl uppercase tracking-[0.18em] text-foreground/80 sm:text-xl lg:text-2xl">
                <span className="h-px w-8 bg-primary" />
                Tested · Warrantied · Shipped
              </span>
            </h1>
          </div>

          <p className="mt-7 max-w-xl text-base text-foreground/70 sm:text-lg">
            Genuine OEM engines, transmissions, batteries, filters, spark plugs and
            suspension parts for Ford, Chevy, Honda, Toyota and more — inspected,
            warrantied and shipped nationwide by specialists who pick up the phone.
          </p>

          <PartFinder />

          {/* CTA cluster */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/catalog"
              className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-sm bg-primary px-8 py-4 font-display text-lg tracking-wider text-primary-foreground transition-all hover:bg-primary-glow red-glow"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              SHOP PARTS
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={PHONE_HREF}
              className="group flex items-center justify-center gap-3 rounded-sm border border-foreground/20 bg-background/40 px-6 py-4 backdrop-blur-md transition-all hover:border-primary/60 hover:bg-background/60"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Phone className="h-4 w-4" />
              </span>
              <span className="text-left">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-foreground/60">
                  Talk to a Specialist
                </span>
                <span className="block font-display text-lg tracking-wider text-foreground">
                  {PHONE}
                </span>
              </span>
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border/60 pt-8">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground/80">
                4.9/5
              </span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                8k+ Reviews
              </span>
            </div>
            {[
              { icon: ShieldCheck, label: "Tested Inventory" },
              { icon: Truck, label: "Nationwide Shipping" },
              { icon: Wrench, label: "Expert Support" },
            ].map(({ icon: Icon, label }) => (

              <div
                key={label}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-foreground/70"
              >
                <Icon className="h-4 w-4 text-primary" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Featured part card + category stats */}
        <div className="relative z-10 hidden lg:col-span-5 lg:block">
          <div className="relative">
            {/* Decorative corner brackets framing the hero column */}
            <div className="pointer-events-none absolute -right-3 -top-3 z-30 h-16 w-16 border-r-2 border-t-2 border-primary/60" />
            <div className="pointer-events-none absolute -bottom-3 -left-3 z-30 h-16 w-16 border-b-2 border-l-2 border-primary/60" />

            {/* Featured product card */}
            <div
              className="group relative overflow-hidden rounded-sm border border-primary/30 bg-card shadow-elevated animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              {/* Eyebrow ribbon */}
              <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between bg-gradient-to-r from-background/95 via-background/80 to-transparent px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-primary">
                    Featured Part
                  </span>
                </div>
                <span className="rounded-sm border border-primary/40 bg-primary/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-primary">
                  OEM · In Stock
                </span>
              </div>

              {/* Image */}
              <div className="relative aspect-[5/4] overflow-hidden bg-secondary">
                <img
                  src={heroEngine}
                  alt="Ford Expedition 5.4L V8 engine"
                  loading="eager"
                  className="h-full w-full object-contain p-6 transition-transform duration-[1.2s] group-hover:scale-105"
                />
                {/* dark gradient bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                {/* Floating warranty pill */}
                <div className="absolute right-4 top-14 flex items-center gap-2 rounded-sm border border-primary/40 bg-background/80 px-3 py-2 backdrop-blur-md">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <div className="leading-tight">
                    <div className="font-display text-sm tracking-wider">90-DAY</div>
                    <div className="text-[8px] uppercase tracking-widest text-muted-foreground">Warranty</div>
                  </div>
                </div>
              </div>

              {/* Bottom info bar */}
              <div className="relative -mt-16 flex items-end justify-between gap-4 p-5">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
                    Engines · Ford
                  </div>
                  <div className="mt-1 font-display text-xl leading-tight tracking-wider text-foreground sm:text-2xl">
                    EXPEDITION 5.4L V8
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Triton V8 · Compression tested · Ready to ship
                  </div>
                </div>
                <Link
                  to="/catalog"
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-all hover:bg-primary-glow red-glow-hover"
                  aria-label="Browse catalog"
                >
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Category stat row */}
            <div
              className="mt-4 grid grid-cols-3 gap-3 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              {[
                { icon: Cog, count: "5", label: "Engines" },
                { icon: Gauge, count: "5", label: "Transmissions" },
                { icon: Wrench, count: "5", label: "Other Parts" },
              ].map(({ icon: Icon, count, label }) => (
                <Link
                  key={label}
                  to="/catalog"
                  className="group flex flex-col gap-2 rounded-sm border border-border bg-card/60 p-4 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-card"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-primary" />
                    <ArrowRight className="h-3.5 w-3.5 text-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <div className="leading-none">
                    <span className="font-display text-3xl text-foreground">{count}</span>
                    <span className="ml-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Parts
                    </span>
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/70">
                    {label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="relative z-10 border-t border-border/60 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-hidden px-4 py-3 text-xs font-bold uppercase tracking-[0.3em] text-foreground/60 lg:px-8">
          <div className="flex gap-10 whitespace-nowrap animate-marquee">
            {[
              "Used Engines",
              "Automatic Transmissions",
              "Batteries",
              "Spark Plugs",
              "Air & Cabin Filters",
              "Shocks & Struts",
              "Alternators & Starters",
              "Free Fitment Check",
              "Used Engines",
              "Automatic Transmissions",
              "Batteries",
              "Spark Plugs",
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-3">
                {item}
                <span className="h-1 w-1 rounded-full bg-primary/60" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PartFinder() {
  const navigate = useNavigate();
  const [make, setMake] = useState("");
  const [cat, setCat] = useState("");
  const sel =
    "h-12 w-full rounded-sm border border-border bg-background/70 px-3 text-sm text-foreground backdrop-blur-md focus:border-primary focus:outline-none";
  return (
    <form
      className="mt-8 max-w-2xl rounded-sm border border-primary/30 bg-card/70 p-4 backdrop-blur-md"
      onSubmit={(e) => {
        e.preventDefault();
        navigate({ to: "/catalog", search: { make: make || undefined, category: cat || undefined } });
      }}
    >
      <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
        <Search className="h-3.5 w-3.5" /> Find your part
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <select aria-label="Vehicle make" value={make} onChange={(e) => setMake(e.target.value)} className={sel}>
          <option value="">Any vehicle make</option>
          {BRANDS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <select aria-label="Part type" value={cat} onChange={(e) => setCat(e.target.value)} className={sel}>
          <option value="">All part types</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
        <button type="submit" className="h-12 rounded-sm bg-primary px-6 font-display tracking-wider text-primary-foreground hover:bg-primary-glow">
          SEARCH
        </button>
      </div>
    </form>
  );
}

function BrandsStrip() {
  return (
    <section className="border-y border-border bg-card/40 py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8 text-center">
          <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Brands We Support</div>
          <h2 className="mt-2 font-display text-3xl tracking-wider">SHOP PARTS BY VEHICLE MAKE</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {BRANDS.map((brand) => (
            <Link
              key={brand}
              to="/catalog"
              search={{ make: brand }}
              className="group flex h-20 items-center justify-center rounded-sm border border-border bg-background/40 transition-all hover:border-primary hover:bg-primary/5 hover:red-glow"
            >
              <span className="font-display text-2xl tracking-wider text-foreground/60 transition-colors group-hover:text-primary">
                {brand.toUpperCase()}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 lg:px-8">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute -right-40 bottom-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.6) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">
                Shop by Category
              </div>
            </div>
            <h2 className="mt-3 font-display text-4xl tracking-wider sm:text-6xl">
              QUALITY AUTO PARTS
              <br />
              FOR <span className="text-gradient-red">EVERY VEHICLE</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="text-sm text-muted-foreground">
              Three specialized departments. Tested, catalogued and ready to
              ship — from complete engines and transmissions to batteries, filters and suspension.
            </p>
            <Link
              to="/catalog"
              className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-widest text-primary hover:underline"
            >
              View Full Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 3-column feature cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
          {CATEGORIES.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.slug] ?? Cog;
            const catProducts = PRODUCTS.filter((p) => p.category === cat.slug);
            const count = catProducts.length;
            const previews = catProducts.slice(0, 3);
            return (
              <Link
                key={cat.slug}
                to="/catalog"
                search={{ category: cat.slug }}
                className="group relative flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/60 red-glow-hover animate-fade-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Image header */}
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  {/* Overlay gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 to-primary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Big rank numeral */}
                  <div className="absolute right-4 top-4 font-display text-6xl leading-none tracking-tighter text-primary/30 transition-colors group-hover:text-primary/60">
                    0{idx + 1}
                  </div>

                  {/* Icon badge */}
                  <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-sm border border-primary/40 bg-background/70 backdrop-blur-md transition-all group-hover:border-primary group-hover:bg-primary">
                    <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>

                  {/* Title overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-6 bg-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
                        {count} Parts
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-3xl tracking-wider transition-colors group-hover:text-primary sm:text-4xl">
                      {cat.name.toUpperCase()}
                    </h3>
                  </div>
                </div>

                {/* Product preview thumbs */}
                <div className="flex items-center gap-2 border-t border-border bg-background/50 p-4">
                  <div className="flex -space-x-2">
                    {previews.map((p) => (
                      <div
                        key={p.id}
                        className="h-10 w-10 overflow-hidden rounded-sm border-2 border-card bg-background"
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          onError={(e) => {
                            const img = e.currentTarget;
                            const fb = CATEGORY_FALLBACK[p.category];
                            if (fb && img.src !== fb) img.src = fb;
                          }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="ml-auto flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-widest text-primary transition-all group-hover:gap-3">
                    Browse
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0]?.slug ?? "all");
  const items = PRODUCTS.filter((p) => p.category === activeCategory).slice(0, 8);
  const activeCat = CATEGORIES.find((c) => c.slug === activeCategory);
  const [api, setApi] = useState<CarouselApi | null>(null);
  const isHoveringRef = useRef(false);

  // Auto-advance the carousel every 3.5s; pauses on hover or when tab is hidden.
  useEffect(() => {
    if (!api) return;
    const id = window.setInterval(() => {
      if (isHoveringRef.current) return;
      if (typeof document !== "undefined" && document.hidden) return;
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 3500);
    return () => window.clearInterval(id);
  }, [api, activeCategory]);

  // Auto-rotate active category every 8s; pauses on hover or when tab is hidden.
  useEffect(() => {
    if (CATEGORIES.length <= 1) return;
    const id = window.setInterval(() => {
      if (isHoveringRef.current) return;
      if (typeof document !== "undefined" && document.hidden) return;
      setActiveCategory((current) => {
        const idx = CATEGORIES.findIndex((c) => c.slug === current);
        const next = CATEGORIES[(idx + 1) % CATEGORIES.length];
        return next?.slug ?? current;
      });
    }, 8000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="relative overflow-hidden border-y border-border bg-background px-4 py-24 lg:px-8"
      onMouseEnter={() => {
        isHoveringRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveringRef.current = false;
      }}
    >
      {/* Background */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[160px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.6) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 30%, transparent 80%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Flame className="h-4 w-4 text-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
                Top Picks · This Week
              </span>
            </div>
            <h2 className="mt-3 font-display text-5xl tracking-wider sm:text-7xl">
              BEST-SELLING <span className="text-gradient-red">PARTS.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              Our top-moving inventory — ranked by sales velocity and refreshed weekly across every category.
            </p>
          </div>
          <Link
            to="/catalog"
            className="inline-flex w-fit items-center gap-2 rounded-sm border border-foreground/20 bg-card/50 px-5 py-3 font-display text-sm tracking-wider backdrop-blur-md transition-all hover:border-primary hover:text-primary"
          >
            VIEW FULL CATALOG <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tab strip (underline tabs) */}
        <div className="mb-6 -mx-4 overflow-x-auto px-4 pb-2">
          <div className="flex min-w-max items-center gap-1 border-b border-border">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.slug] ?? Cog;
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`relative flex items-center gap-2 px-4 py-3 font-display text-xs uppercase tracking-widest transition-all duration-500 ${
                    isActive ? "text-foreground" : "text-foreground/50 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {cat.name}
                  <span
                    className={`absolute inset-x-0 -bottom-px h-[2px] origin-left bg-primary transition-transform duration-500 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category banner */}
        <div className="mb-6 flex items-center justify-between gap-3 rounded-sm bg-primary px-5 py-3 text-primary-foreground">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5" />
            <div>
              <div className="font-display text-lg tracking-wider">
                {activeCat?.name?.toUpperCase()} — TOP {items.length}
              </div>
              <div className="text-[10px] uppercase tracking-widest opacity-80">
                Ranked by sales · Updated weekly
              </div>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <div className="font-display text-2xl tracking-wider">{items.length}</div>
            <div className="text-[9px] uppercase tracking-widest opacity-80">On board</div>
          </div>
        </div>

        {/* Product carousel */}
        <Carousel
          key={activeCategory}
          setApi={setApi}
          opts={{ align: "start", loop: true }}
          className="animate-fade-up relative transition-opacity duration-500"
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
        >
          <CarouselContent className="-ml-4">
            {items.map((p, i) => {
              const rank = i + 1;
              const isTop = rank === 1;
              return (
                <CarouselItem
                  key={p.id}
                  className="pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <Link
                    to="/product/$id"
                    params={{ id: p.id }}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-sm border bg-card/40 backdrop-blur-md transition-all hover:-translate-y-1 ${
                      isTop
                        ? "border-primary/60 red-glow"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-background">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        onError={(e) => {
                          const img = e.currentTarget;
                          const fb = CATEGORY_FALLBACK[p.category];
                          if (fb && img.src !== fb) img.src = fb;
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                      {/* Rank tile */}
                      <div
                        className={`absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-sm font-display text-lg tracking-wider ${
                          isTop
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-background/80 text-foreground"
                        }`}
                      >
                        {String(rank).padStart(2, "0")}
                      </div>
                      {/* Condition badge */}
                      <span className="absolute right-3 top-3 rounded-sm border border-border bg-background/80 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-foreground/80 backdrop-blur-md">
                        {p.condition}
                      </span>
                      {isTop && (
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-sm bg-primary px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-primary-foreground">
                          <Flame className="h-3 w-3" /> Top Pick
                        </span>
                      )}
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-primary">
                          {p.compatibility.split(" ")[0]}
                        </span>
                        <span className="h-2 w-px bg-foreground/30" />
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, s) => (
                            <Star
                              key={s}
                              className="h-3 w-3 fill-primary text-primary"
                            />
                          ))}
                        </div>
                      </div>
                      <h3 className="line-clamp-2 font-display text-lg leading-tight tracking-wider transition-colors group-hover:text-primary sm:text-xl">
                        {p.title}
                      </h3>
                      <div className="mt-auto flex items-end justify-between border-t border-border/60 pt-4">
                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-widest text-foreground/50">
                            Price
                          </div>
                          <div className="font-display text-2xl text-primary">
                            ${(p.price ?? 0).toLocaleString("en-US")}
                          </div>
                        </div>
                        <span className="flex items-center gap-1 rounded-sm border border-border px-3 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                          View <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/50">
              Showing {items.length} of {PRODUCTS.filter((p) => p.category === activeCategory).length} · Swipe or use arrows
            </div>
            <div className="flex items-center gap-2">
              <CarouselPrevious className="static translate-x-0 translate-y-0 h-10 w-10 rounded-sm border-border bg-card/50 backdrop-blur-md hover:border-primary hover:bg-primary hover:text-primary-foreground" />
              <CarouselNext className="static translate-x-0 translate-y-0 h-10 w-10 rounded-sm border-border bg-card/50 backdrop-blur-md hover:border-primary hover:bg-primary hover:text-primary-foreground" />
            </div>
          </div>
        </Carousel>

        {/* Helper strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-sm border border-dashed border-primary/30 bg-card/30 p-6 backdrop-blur-md sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-primary-foreground red-glow">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <div className="font-display text-lg tracking-wider">
                DON&apos;T SEE IT?
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Specialists locate rare parts within 24 hours.
              </div>
            </div>
          </div>
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 rounded-sm border border-primary px-6 py-3 font-display text-base tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            CALL {PHONE} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function CommitmentSection() {
  const features = [
    {
      icon: Award,
      title: "Commitment",
      text: "Every order backed by a 100% inspection promise and a no-questions-asked replacement policy.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      text: "Reclaimed OEM cores, recyclable packaging and responsible disposal of every component we handle.",
    },
    {
      icon: ShieldCheck,
      title: "Reliability",
      text: "One of the country's most trusted auto parts companies — serving workshops and DIYers nationwide.",
    },
    {
      icon: Sparkles,
      title: "Quality",
      text: "More than 35,000 SKUs of premium-grade parts and equipment, hand-picked by certified technicians.",
    },
    {
      icon: Wrench,
      title: "Services",
      text: "A 30+ strong team of experienced parts pros and ASE-tier diagnostic specialists at your service.",
    },
    {
      icon: HeartHandshake,
      title: "Trust",
      text: "Recognised as one of the country's most trusted aftermarket suppliers — repeat business is 68% of revenue.",
    },
  ];

  const leftItems = features.slice(0, 3);
  const rightItems = features.slice(3, 6);

  return (
    <section className="relative overflow-hidden border-y border-border bg-card/30 px-4 py-24 lg:px-8 lg:py-28">
      {/* Background flair */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[180px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[180px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
              Our Commitment
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-wider sm:text-6xl lg:text-7xl">
            QUALITY PARTS,{" "}
            <span className="text-gradient-red">HONEST SERVICE</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-foreground/65 sm:text-base">
            We deliver premium-quality auto parts with unmatched reliability and customer service — built around the standards real workshops actually need.
          </p>
        </div>

        {/* Body: 3 cols on desktop with car centered */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* LEFT items */}
          <div className="flex flex-col gap-10 lg:col-span-4">
            {leftItems.map(({ icon: Icon, title, text }, i) => (
              <FeatureBlock
                key={title}
                Icon={Icon}
                title={title}
                text={text}
                align="right"
                index={i + 1}
              />
            ))}
          </div>

          {/* CENTER car image */}
          <div className="relative order-first lg:order-none lg:col-span-4">
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              {/* Concentric glow rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-transparent to-transparent blur-3xl" />
              <div className="absolute inset-6 rounded-full border border-primary/15" />
              <div className="absolute inset-14 rounded-full border border-primary/10" />
              <div className="absolute inset-24 rounded-full border border-primary/5" />
              {/* Corner brackets */}
              <div className="absolute left-0 top-0 h-10 w-10 border-l-2 border-t-2 border-primary/60" />
              <div className="absolute right-0 top-0 h-10 w-10 border-r-2 border-t-2 border-primary/60" />
              <div className="absolute bottom-0 left-0 h-10 w-10 border-b-2 border-l-2 border-primary/60" />
              <div className="absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-primary/60" />
              {/* Parts collage */}
              <div className="absolute inset-5 grid grid-cols-2 grid-rows-2 gap-3">
                {[imgTrans, imgShocks, imgBattery, imgPlugs].map((src, i) => (
                  <div key={i} className="overflow-hidden rounded-sm border border-primary/30 bg-secondary">
                    <img src={src} alt="Tested used auto part" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT items */}
          <div className="flex flex-col gap-10 lg:col-span-4">
            {rightItems.map(({ icon: Icon, title, text }, i) => (
              <FeatureBlock
                key={title}
                Icon={Icon}
                title={title}
                text={text}
                align="left"
                index={i + 4}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({
  Icon,
  title,
  text,
  align,
  index,
}: {
  Icon: typeof Award;
  title: string;
  text: string;
  align: "left" | "right";
  index: number;
}) {
  const isRight = align === "right";
  return (
    <div
      className={`group flex items-start gap-4 ${
        isRight ? "lg:flex-row-reverse lg:text-right" : ""
      }`}
    >
      {/* Icon */}
      <div className="relative shrink-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:red-glow">
          <Icon className="h-5 w-5" />
        </div>
        <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary font-mono text-[8px] font-bold text-primary-foreground">
          {String(index).padStart(2, "0")}
        </span>
      </div>
      {/* Text */}
      <div className="flex-1">
        <h3 className="font-display text-xl uppercase tracking-wider">
          {title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-foreground/60 sm:text-sm">
          {text}
        </p>
      </div>
    </div>
  );
}

function WhyChooseUs() {
  const featured = {
    icon: ShieldCheck,
    title: "Every Part, Tested First",
    text:
      "We don't just resell — we inspect, photograph, and document every engine, transmission and component before it leaves the warehouse. If it ships from us, it's been verified by a real technician.",
    bullets: [
      "Compression & leak-down tested",
      "VIN-traceable provenance",
      "90-day parts warranty included",
      "Photo report sent on request",
    ],
  };
  const items = [
    { icon: PackageCheck, title: "OEM & Aftermarket", text: "Genuine factory parts and trusted aftermarket spares for every major brand.", stat: "35K+", statLabel: "Parts cataloged" },
    { icon: Truck, title: "Nationwide Shipping", text: "Fast doorstep delivery from regional warehouses coast-to-coast.", stat: "48H", statLabel: "Dispatch window" },
    { icon: Search, title: "Hard-to-Find Parts", text: "Specialists in rare, discontinued and hard-to-source OEM parts.", stat: "24H", statLabel: "Average locate time" },
    { icon: Headphones, title: "Expert Assistance", text: "Real parts pros confirm fitment over the phone or by email.", stat: "7d", statLabel: "Live support" },
    { icon: Award, title: "Warranty Backed", text: "Up to lifetime warranty on select inventory — honoured nationwide.", stat: "Lifetime", statLabel: "Top-tier coverage" },
  ];
  return (
    <section className="relative overflow-hidden px-4 py-24 lg:px-8">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[160px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary/8 blur-[160px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
                Why Byused Parts
              </span>
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wider sm:text-7xl">
              BUILT BY
              <br />
              <span className="text-gradient-red">PARTS PEOPLE.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-foreground/70">
              We&apos;re a parts house run by mechanics, not marketers. From
              cataloguing to dispatch, every step exists to put the right part
              in your hands faster — nationwide, with zero ambiguity.
            </p>
          </div>
        </div>

        {/* Split: featured pillar + benefit grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: featured pillar card */}
          <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-gradient-to-br from-card via-card/60 to-background p-8 lg:col-span-5 red-glow-hover">
            {/* Decorative big icon ghost */}
            <featured.icon
              aria-hidden
              className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 text-primary/[0.06]"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 font-display text-[10px] tracking-widest text-primary-foreground red-glow">
                <Sparkles className="h-3 w-3" /> SIGNATURE PROMISE
              </div>
              <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <featured.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-4xl leading-tight tracking-wider">
                {featured.title.toUpperCase()}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                {featured.text}
              </p>
              {/* Bullets */}
              <ul className="mt-6 space-y-2">
                {featured.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-3 text-sm text-foreground/80"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
              {/* Stat footer */}
              <div className="mt-8 flex items-end justify-between border-t border-border/60 pt-5">
                <div>
                  <div className="font-display text-5xl tracking-wider text-primary">
                    100<span className="text-2xl">%</span>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">
                    Pre-ship inspection rate
                  </div>
                </div>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 rounded-sm border border-foreground/20 bg-background/40 px-4 py-2 font-display text-xs tracking-widest backdrop-blur-md transition-all hover:border-primary hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5" /> ASK A PRO
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: 5 benefit rows */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            {items.map(({ icon: Icon, title, text, stat, statLabel }, i) => (
              <div
                key={title}
                className="group flex items-center gap-4 rounded-sm border border-border bg-card/40 p-4 backdrop-blur-md transition-all hover:border-primary/50 hover:bg-card/70 sm:gap-5 sm:p-5"
              >
                {/* Index */}
                <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40 sm:block">
                  /{String(i + 2).padStart(2, "0")}
                </div>
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground sm:h-14 sm:w-14">
                  <Icon className="h-5 w-5" />
                </div>
                {/* Text */}
                <div className="flex-1">
                  <h4 className="font-display text-lg uppercase tracking-wider sm:text-xl">
                    {title}
                  </h4>
                  <p className="mt-0.5 text-xs text-foreground/60 sm:text-sm">
                    {text}
                  </p>
                </div>
                {/* Stat */}
                <div className="shrink-0 border-l border-border pl-4 text-right sm:pl-5">
                  <div className="font-display text-2xl tracking-wider text-primary sm:text-3xl">
                    {stat}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-foreground/50">
                    {statLabel}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NeedPartCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="grid h-full w-full grid-cols-3 opacity-50">
          {[imgCRV, imgAir, imgCabin].map((src, i) => (
            <img key={i} src={src} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Need It Today?</div>
          <h2 className="mt-3 font-display text-5xl tracking-wider sm:text-7xl">
            NEED A PART<br />
            <span className="text-gradient-red">FAST?</span>
          </h2>
          <p className="mt-4 max-w-lg text-lg text-foreground/80">
            Talk directly with our auto parts experts today. We confirm fitment, lock in pricing, and dispatch same-day on in-stock items nationwide.
          </p>
          <a
            href={PHONE_HREF}
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-5 font-display text-2xl tracking-wider text-primary-foreground transition-all hover:bg-primary-glow red-glow animate-pulse-red"
          >
            <Phone className="h-5 w-5" /> {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  const current = TESTIMONIALS[active];

  return (
    <section className="relative overflow-hidden border-t border-border px-4 py-24 lg:px-8 lg:py-28">
      {/* Background flair */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-[160px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.5) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
                Voices from the Garage
              </span>
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wider sm:text-7xl">
              TRUSTED BY{" "}
              <span className="text-gradient-red">DRIVERS.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="flex items-center justify-start gap-6 lg:justify-end">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <div>
                  <div className="font-display text-2xl tracking-wider text-primary">
                    4.9
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-foreground/60">
                    Avg. rating
                  </div>
                </div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="font-display text-2xl tracking-wider">
                  8,000<span className="text-primary">+</span>
                </div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-foreground/60">
                  Verified reviews
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Body: feature card + side list */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured quote */}
          <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-gradient-to-br from-card via-card/70 to-background p-8 lg:col-span-7 lg:p-12">
            {/* Big ghost quote */}
            <Quote
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-6 h-56 w-56 text-primary/[0.07]"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 font-display text-[10px] tracking-widest text-primary-foreground red-glow">
                <Star className="h-3 w-3 fill-current" /> CUSTOMER SPOTLIGHT
              </div>
              <div className="mt-6 flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p
                key={active}
                className="mt-6 font-display text-2xl leading-snug tracking-wide text-foreground sm:text-3xl lg:text-4xl animate-fade-up"
              >
                &ldquo;{current.text}&rdquo;
              </p>
              <div className="mt-10 flex items-center justify-between border-t border-border/60 pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-xl text-primary-foreground red-glow">
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display text-lg tracking-wider">
                      {current.name}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/60">
                      {current.vehicle}
                    </div>
                  </div>
                </div>
                {/* Pagination dots */}
                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === active
                          ? "w-8 bg-primary"
                          : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Side list */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.name}
                  onClick={() => setActive(i)}
                  className={`group flex items-start gap-4 rounded-sm border p-5 text-left transition-all ${
                    isActive
                      ? "border-primary/60 bg-card/80 red-glow-hover"
                      : "border-border bg-card/30 hover:border-primary/40 hover:bg-card/60"
                  }`}
                >
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-foreground/40">
                    /0{i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="flex text-primary">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star
                            key={k}
                            className="h-3 w-3 fill-current"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/75">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <div className="font-display text-sm tracking-wider">
                          {t.name}
                        </div>
                        <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-foreground/55">
                          {t.vehicle}
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 transition-all ${
                          isActive
                            ? "translate-x-0 text-primary"
                            : "-translate-x-1 text-foreground/40 group-hover:translate-x-0 group-hover:text-primary"
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
