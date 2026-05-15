import { Link, useRouterState } from "@tanstack/react-router";
import { Phone, ShoppingCart, Menu, X, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { PHONE, PHONE_HREF } from "@/lib/data";
import { LogoMark } from "@/components/LogoMark";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/catalog", label: "Catalog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const { count, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {/* Main bar */}
      <div
        className={`relative border-b transition-all duration-300 ${
          scrolled
            ? "border-border/60 bg-background/85 backdrop-blur-xl"
            : "border-border/30 bg-background/60 backdrop-blur-md"
        }`}
      >
        {/* Top red accent line */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-70" />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 lg:px-8">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <LogoMark size={44} withGlow />
            <div className="leading-none">
              <div className="font-display text-2xl tracking-[0.18em] text-foreground">
                BYUSED<span className="text-primary">PARTS</span>
              </div>
              <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.4em] text-foreground/50">
                Est. 2014
              </div>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden items-center lg:flex">
            {navLinks.map((l) => {
              const active = path === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`group relative px-4 py-2 font-heading text-[13px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                    active ? "text-primary" : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  {l.label}
                  <span
                    className={`pointer-events-none absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 bg-primary transition-all duration-300 ${
                      active ? "w-6" : "w-0 group-hover:w-6"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={PHONE_HREF}
              className="group hidden items-center gap-2.5 rounded-sm bg-primary px-4 py-2.5 font-heading text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary-glow red-glow-hover md:flex"
            >
              <Phone className="h-4 w-4" />
              {PHONE}
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-border/60 bg-secondary/60 transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-4 w-4" />
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground animate-pulse-red">
                  {count}
                </span>
              )}
            </button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-border/60 bg-secondary/60 transition-colors hover:border-primary hover:text-primary lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-border/40 bg-background/95 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col px-4 py-3">
            {navLinks.map((l) => {
              const active = path === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between border-b border-border/30 py-3 font-heading text-sm font-semibold uppercase tracking-[0.22em] last:border-b-0 ${
                    active ? "text-primary" : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {l.label}
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
            <a
              href={PHONE_HREF}
              className="mt-3 flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-3 font-heading text-sm font-bold uppercase tracking-widest text-primary-foreground"
            >
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
