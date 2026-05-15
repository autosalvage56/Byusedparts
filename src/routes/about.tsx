import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Wrench,
  Truck,
  Star,
  Phone,
  ArrowRight,
  CheckCircle2,
  Award,
  Target,
  Eye,
  HeartHandshake,
  Users,
  PackageCheck,
  Sparkles,
  Quote,
} from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";
import { PHONE, PHONE_HREF } from "@/lib/data";

const ABOUT_HERO_IMG =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Byused Parts" },
      {
        name: "description",
        content:
          "Byused Parts is a phone-direct auto parts specialist with decades of combined experience sourcing OEM and aftermarket inventory for every major brand.",
      },
      { property: "og:title", content: "About Byused Parts" },
      {
        property: "og:description",
        content: "Phone-direct auto parts specialists — coast to coast.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <AboutHero />
      <StoryStats />
      <MissionVision />
      <Timeline />
      <CoreValues />
      <Team />
      <Testimonial />
      <CTA />
    </>
  );
}

/* ------------------------------ Hero ------------------------------ */
function AboutHero() {
  const heroStats = [
    { n: "15+", l: "Years" },
    { n: "35K+", l: "Parts" },
    { n: "8K+", l: "Reviews" },
    { n: "98%", l: "Fitment" },
  ];
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={ABOUT_HERO_IMG}
          alt="Workshop engine bay"
          className="h-full w-full object-cover"
          loading="eager"
          width={1920}
          height={1080}
        />
        {/* Dark gradient + red wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, oklch(0.10 0.005 250 / 0.96) 0%, oklch(0.13 0.005 250 / 0.88) 38%, oklch(0.13 0.005 250 / 0.55) 70%, oklch(0.58 0.22 25 / 0.18) 100%)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.7) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.7) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Scanline */}
        <div className="absolute inset-0 scanline opacity-15" />
        {/* Bottom fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* Corner brackets on the section frame */}
      <span className="pointer-events-none absolute left-6 top-6 h-12 w-12 border-l-2 border-t-2 border-primary/70" />
      <span className="pointer-events-none absolute right-6 top-6 h-12 w-12 border-r-2 border-t-2 border-primary/70" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Headline */}
        <div className="relative max-w-5xl animate-fade-up">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-4 -top-10 select-none font-display text-[10rem] leading-none tracking-tighter text-primary/[0.08] sm:text-[14rem] lg:text-[18rem]"
          >
            01
          </span>
          <h1 className="relative font-display leading-[0.85] tracking-wider">
            <span className="block text-5xl sm:text-7xl lg:text-[8rem]">
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px oklch(0.58 0.22 25)" }}
              >
                BUILT
              </span>{" "}
              IN THE
            </span>
            <span className="mt-2 block text-5xl sm:text-7xl lg:text-[8rem]">
              <span className="text-gradient-red">GARAGE.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-base text-foreground/75 sm:text-lg">
            We&apos;re not a marketplace. We&apos;re a parts counter staffed
            by techs who&apos;ve had their hands on the same engines and
            transmissions we ship. Real fitment advice, tested inventory and
            same-day dispatch &mdash; the way it used to be done.
          </p>
        </div>

        {/* CTA cluster */}
        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up">
          <Link
            to="/catalog"
            className="group inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-4 font-display text-base tracking-wider text-primary-foreground transition-all hover:bg-primary-glow red-glow"
          >
            BROWSE CATALOG
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={PHONE_HREF}
            className="group inline-flex items-center gap-3 rounded-sm border border-foreground/25 bg-background/40 px-5 py-3.5 backdrop-blur-md transition-all hover:border-primary"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Phone className="h-4 w-4" />
            </span>
            <span className="text-left">
              <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-foreground/60">
                Talk to a Specialist
              </span>
              <span className="block font-display text-lg tracking-wider">
                {PHONE}
              </span>
            </span>
          </a>
        </div>

        {/* Stat bar */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 sm:grid-cols-4">
          {heroStats.map(({ n, l }) => (
            <div
              key={l}
              className="flex items-center justify-between bg-background/70 px-5 py-5 backdrop-blur-md transition-colors hover:bg-background/90"
            >
              <div>
                <div className="font-display text-3xl tracking-wider text-gradient-red sm:text-4xl">
                  {n}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.35em] text-foreground/55">
                  {l}
                </div>
              </div>
              <span className="h-8 w-px bg-primary/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Story + Stats ------------------------------ */
function StoryStats() {
  const stats = [
    { n: "15+", l: "Years Experience", icon: Award },
    { n: "35K+", l: "Parts In Stock", icon: PackageCheck },
    { n: "98%", l: "Fitment Accuracy", icon: Target },
    { n: "48hr", l: "Avg. Dispatch", icon: Truck },
  ];
  return (
    <section className="relative border-b border-border px-4 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
                Who We Are
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-wider sm:text-5xl lg:text-6xl">
              A PARTS HOUSE BUILT ON{" "}
              <span className="text-gradient-red">TRUST.</span>
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-foreground/75 lg:col-span-6">
            <p>
              We don&apos;t run a faceless checkout. Our specialists verify
              your VIN, your engine code and your install &mdash; then lock
              pricing and dispatch same-day on in-stock items. Real humans,
              not chatbots.
            </p>
            <p>
              Every engine and transmission that leaves our warehouse has
              been inspected, photographed and documented. If it ships from
              Byused Parts, it&apos;s been verified by a technician &mdash; not
              forwarded blind from a third-party warehouse.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {stats.map(({ n, l, icon: Icon }) => (
            <div
              key={l}
              className="group relative overflow-hidden rounded-sm border border-border bg-card/50 p-6 transition-all hover:border-primary/60 hover:bg-card"
            >
              <Icon
                aria-hidden
                className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 text-primary/[0.08]"
              />
              <Icon className="h-6 w-6 text-primary" />
              <div className="mt-4 font-display text-5xl tracking-wider text-gradient-red">
                {n}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-foreground/60">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Mission / Vision ------------------------------ */
function MissionVision() {
  const cards = [
    {
      tag: "Mission",
      icon: Target,
      title: "Put the right part in the right hands.",
      text:
        "Cut the guesswork out of parts ordering with verified fitment, tested inventory and a human voice on the other end of the line.",
    },
    {
      tag: "Vision",
      icon: Eye,
      title: "Be the most trusted parts counter in the country.",
      text:
        "A name workshops reach for first \u2014 built on consistency, transparent pricing and parts that arrive ready to install.",
    },
    {
      tag: "Promise",
      icon: HeartHandshake,
      title: "If we ship it, we stand behind it.",
      text:
        "Every order ships with documentation, warranty coverage and a direct line to a specialist who knows your part.",
    },
  ];
  return (
    <section className="relative overflow-hidden border-b border-border bg-card/30 px-4 py-20 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[160px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
              What Drives Us
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="mt-3 font-display text-4xl tracking-wider sm:text-5xl">
            MISSION, VISION &amp;{" "}
            <span className="text-gradient-red">PROMISE</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map(({ tag, icon: Icon, title, text }) => (
            <div
              key={tag}
              className="group relative overflow-hidden rounded-sm border border-border bg-card p-7 transition-all hover:border-primary/60 red-glow-hover"
            >
              <Icon
                aria-hidden
                className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 text-primary/[0.06]"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-primary">
                  <Icon className="h-3 w-3" /> {tag}
                </span>
                <h3 className="mt-5 font-display text-2xl leading-tight tracking-wider">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Timeline ------------------------------ */
function Timeline() {
  const milestones = [
    {
      year: "2010",
      title: "Founded on a phone line.",
      text: "Started as a two-man parts counter with one rule: pick up the phone.",
    },
    {
      year: "2014",
      title: "Warehouse #1 opens.",
      text: "A 6,000 sq ft facility lets us begin inspecting and photographing every unit.",
    },
    {
      year: "2018",
      title: "10,000+ SKUs cataloged.",
      text: "Launched our verified inventory database and 90-day warranty program.",
    },
    {
      year: "2022",
      title: "Nationwide dispatch network.",
      text: "Regional fulfillment partners drop our average delivery to 48 hours.",
    },
    {
      year: "Today",
      title: "35,000+ parts.",
      text: "Still the same phone-direct counter \u2014 scaled to every state in the country.",
    },
  ];
  return (
    <section className="relative border-b border-border px-4 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
                The Journey
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-wider sm:text-5xl lg:text-6xl">
              MILESTONES ON THE{" "}
              <span className="text-gradient-red">ROAD.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-foreground/65 sm:text-base">
              From a single bench seat at a counter to a nationwide parts
              operation &mdash; here&apos;s how we got here.
            </p>
          </div>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 h-full w-px bg-border lg:hidden" />
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-border lg:block" />

          <ol className="relative grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-4">
            {milestones.map((m, i) => (
              <li key={m.year} className="relative pl-12 lg:pl-0 lg:pt-16">
                <span className="absolute left-2 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-background lg:left-0 lg:top-[26px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  /{String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-1 font-display text-3xl tracking-wider text-foreground">
                  {m.year}
                </div>
                <div className="mt-2 font-display text-lg uppercase tracking-wider text-foreground/90">
                  {m.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                  {m.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Core Values ------------------------------ */
function CoreValues() {
  const values = [
    {
      icon: ShieldCheck,
      t: "Inspected Inventory",
      d: "Every engine and transmission is compression-tested and photo-documented before listing.",
    },
    {
      icon: Wrench,
      t: "Real Specialists",
      d: "Trained parts pros \u2014 not order-takers \u2014 confirm fitment over phone or email.",
    },
    {
      icon: Truck,
      t: "Nationwide Shipping",
      d: "Coast-to-coast logistics with full tracking and signature-on-delivery on big-ticket parts.",
    },
    {
      icon: Star,
      t: "Backed by Warranty",
      d: "From 90 days to lifetime coverage, depending on the component you buy.",
    },
    {
      icon: Sparkles,
      t: "OEM & Aftermarket",
      d: "Factory original parts and trusted aftermarket spares \u2014 both vetted by our techs.",
    },
    {
      icon: CheckCircle2,
      t: "Transparent Pricing",
      d: "Locked-in pricing, no surprise fees, and clear photos of the part you are actually getting.",
    },
  ];
  return (
    <section className="relative border-b border-border bg-card/30 px-4 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
              Core Values
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="mt-3 font-display text-4xl tracking-wider sm:text-5xl">
            HOW WE <span className="text-gradient-red">OPERATE</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, t, d }, i) => (
            <div
              key={t}
              className="group relative overflow-hidden rounded-sm border border-border bg-card p-7 transition-all hover:border-primary/50"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-foreground/45">
                    /{String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-1 font-display text-xl uppercase tracking-wider">
                    {t}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    {d}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Team ------------------------------ */
function Team() {
  const team = [
    { initials: "JM", name: "Jordan Mason", role: "Founder \u00b7 Parts Lead" },
    { initials: "RA", name: "Riley Alvarez", role: "Operations Manager" },
    { initials: "CT", name: "Chris Tanaka", role: "Lead Technician" },
    { initials: "SP", name: "Sam Patel", role: "Logistics Lead" },
  ];
  return (
    <section className="relative border-b border-border px-4 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-primary">
                The Crew
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-wider sm:text-5xl lg:text-6xl">
              MEET THE{" "}
              <span className="text-gradient-red">SPECIALISTS.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 lg:col-span-5 lg:justify-end">
            <Users className="h-5 w-5 text-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-foreground/65">
              30+ team members &middot; 200+ combined years on the bench
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {team.map((m, i) => (
            <div
              key={m.name}
              className="group relative overflow-hidden rounded-sm border border-border bg-card/60 p-6 text-center transition-all hover:border-primary/60 hover:bg-card"
            >
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary/40 bg-primary/10 font-display text-3xl tracking-wider text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:red-glow">
                {m.initials}
              </div>
              <div className="mt-5 font-mono text-[9px] uppercase tracking-[0.3em] text-foreground/45">
                /0{i + 1}
              </div>
              <div className="mt-1 font-display text-lg uppercase tracking-wider">
                {m.name}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-foreground/60">
                {m.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonial pull quote ------------------------------ */
function Testimonial() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-card/30 px-4 py-20 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[160px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Quote aria-hidden className="mx-auto h-12 w-12 text-primary" />
        <blockquote className="mt-6 font-display text-3xl leading-snug tracking-wide sm:text-4xl lg:text-5xl">
          &ldquo;Byused Parts is the first call we make for an engine. They
          photograph the unit, they answer questions, and the parts arrive
          ready to install. That&apos;s the whole job.&rdquo;
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-xl text-primary-foreground red-glow">
            D
          </div>
          <div className="text-left">
            <div className="font-display text-lg tracking-wider">
              Dave Carter
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/60">
              Owner, Carter&apos;s Garage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Bottom CTA ------------------------------ */
function CTA() {
  return (
    <section className="relative overflow-hidden px-4 py-20 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute inset-0">
        <img
          src={heroCar}
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">
              Ready when you are
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-wider sm:text-6xl">
              TALK TO A{" "}
              <span className="text-gradient-red">SPECIALIST.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-foreground/75">
              Real parts pros confirm fitment, lock pricing, and dispatch
              same-day on in-stock items. One phone call away.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-5 font-display text-xl tracking-wider text-primary-foreground transition-all hover:bg-primary-glow red-glow animate-pulse-red"
            >
              <Phone className="h-5 w-5" /> {PHONE}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-foreground/20 bg-background/40 px-6 py-3 font-display text-sm tracking-widest backdrop-blur-md transition-all hover:border-primary hover:text-primary"
            >
              CONTACT US <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
