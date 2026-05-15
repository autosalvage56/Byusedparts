import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, ArrowUpRight, Send } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS, HOURS, CATEGORIES } from "@/lib/data";
import { LogoMark } from "@/components/LogoMark";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-primary/40 bg-background">
      {/* Diagonal red accent stripe */}
      <div className="pointer-events-none absolute -top-24 right-0 h-48 w-[60%] -skew-y-3 bg-gradient-to-r from-transparent via-primary/5 to-primary/15" />
      <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary via-primary/30 to-transparent" />

      {/* HUGE wordmark band */}
      <div className="relative border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.5em] text-primary">Ready to Order?</div>
              <h2
                className="mt-3 font-display text-5xl leading-[0.95] tracking-wider sm:text-7xl lg:text-8xl"
                style={{ WebkitTextStroke: "1px oklch(0.58 0.22 25)" }}
              >
                <span className="text-transparent">PICK UP THE</span>
                <br />
                <span className="text-gradient-red">PHONE.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <a
                href={PHONE_HREF}
                className="group flex items-center gap-4 rounded-sm border border-primary/30 bg-primary/5 px-6 py-4 transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground red-glow-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground group-hover:text-primary-foreground/70">
                    24/7 Specialist
                  </div>
                  <div className="font-display text-2xl tracking-wider">{PHONE}</div>
                </div>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-primary"
              >
                or request a callback <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="relative mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand + about */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">
              <LogoMark size={40} />
              <span className="font-display text-3xl tracking-wider">
                BYUSED<span className="text-primary">PARTS</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Phone-direct counter for tested OEM &amp; aftermarket engines, transmissions and parts &mdash;
              shipped nationwide by people who pick up the phone.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Youtube, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="group flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="relative pb-3 font-display text-sm uppercase tracking-[0.3em] text-foreground">
              Navigate
              <span className="absolute bottom-0 left-0 h-[2px] w-6 bg-primary" />
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/catalog", label: "Parts Catalog" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="mr-0 h-px w-0 bg-primary transition-all group-hover:mr-2 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="relative pb-3 font-display text-sm uppercase tracking-[0.3em] text-foreground">
              Shop By
              <span className="absolute bottom-0 left-0 h-[2px] w-6 bg-primary" />
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/catalog"
                    search={{ category: c.slug }}
                    className="group inline-flex items-center text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="mr-0 h-px w-0 bg-primary transition-all group-hover:mr-2 group-hover:w-3" />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div>
            <h4 className="relative pb-3 font-display text-sm uppercase tracking-[0.3em] text-foreground">
              Reach Us
              <span className="absolute bottom-0 left-0 h-[2px] w-6 bg-primary" />
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <a href={EMAIL_HREF} className="break-all hover:text-primary">{EMAIL}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>{HOURS}</span>
              </li>
            </ul>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6"
            >
              <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
                Inventory Alerts
              </label>
              <div className="mt-2 flex overflow-hidden rounded-sm border border-border bg-card focus-within:border-primary">
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="flex-1 bg-transparent px-3 py-2.5 text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex items-center justify-center bg-primary px-4 text-primary-foreground transition-colors hover:bg-primary-glow"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-border/60 bg-card/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground md:flex-row lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            <span>&copy; {new Date().getFullYear()} BYUSED PARTS LLC. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="uppercase tracking-widest hover:text-primary">Privacy</Link>
            <Link to="/terms" className="uppercase tracking-widest hover:text-primary">Terms</Link>
            <Link to="/warranty" className="uppercase tracking-widest hover:text-primary">Warranty</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
