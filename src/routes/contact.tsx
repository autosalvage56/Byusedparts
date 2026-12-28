import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Headphones, ShieldCheck, Truck } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS, HOURS } from "@/lib/data";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact \u2014 Byused Parts" },
      { name: "description", content: "Reach our auto parts specialists by phone, callback request or email. Phone-direct ordering nationwide." },
      { property: "og:title", content: "Contact Byused Parts" },
      { property: "og:description", content: "Reach our specialists by phone, callback or email." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Get In Touch</div>
        <h1 className="mt-2 font-display text-5xl tracking-wider sm:text-7xl">
          TALK TO A <span className="text-gradient-red">SPECIALIST</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          Call us, drop a line, or request a callback. A real parts specialist confirms fitment, locks in pricing,
          and dispatches same-day on in-stock items.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-4 rounded-sm bg-primary p-6 text-primary-foreground transition-all hover:bg-primary-glow red-glow"
            >
              <Phone className="h-8 w-8" />
              <div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">Call Now</div>
                <div className="font-display text-2xl tracking-wider">{PHONE}</div>
              </div>
            </a>

            {[
              { icon: Mail, label: "Email", value: EMAIL, href: EMAIL_HREF },
              { icon: MapPin, label: "Address", value: ADDRESS },
              { icon: Clock, label: "Hours", value: HOURS },
            ].map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <div className="flex items-center gap-4 rounded-sm border border-border bg-card p-5 transition-colors hover:border-primary">
                  <Icon className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</div>
                    <div className="font-heading text-base font-semibold">{value}</div>
                  </div>
                </div>
              );
              return href ? <a key={label} href={href}>{inner}</a> : <div key={label}>{inner}</div>;
            })}

            <div className="rounded-sm border border-border bg-card p-5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary">Why Call Us</div>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Headphones className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span>Speak directly to a parts specialist &mdash; no chatbots, no queues.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span>Fitment confirmed against your VIN before we charge a dollar.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Truck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span>Same-day dispatch on in-stock items, shipped nationwide.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-sm border border-border bg-card p-8">
            <h2 className="font-display text-3xl tracking-wider">REQUEST A CALLBACK</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tell us what you're hunting for. A specialist will call you back fast.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-sm border border-primary/40 bg-primary/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
                <div className="mt-3 font-display text-3xl tracking-wider text-primary">REQUEST RECEIVED</div>
                <p className="mt-2 text-sm text-muted-foreground">We'll be in touch within one business hour.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-bold uppercase tracking-widest text-primary underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  (window as any).gtag?.("event", "conversion", { send_to: "AW-18648822801/3AeqCM_xp9IdEJHoubxF" });
                  setSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { name: "name", label: "Full Name", type: "text" },
                    { name: "phone", label: "Phone Number", type: "tel" },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        {f.label}
                      </label>
                      <input
                        required
                        name={f.name}
                        type={f.type}
                        className="mt-1 w-full rounded-sm border border-border bg-input px-4 py-3 text-sm focus:border-primary focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Year / Make / Model
                  </label>
                  <input
                    required
                    name="vehicle"
                    type="text"
                    placeholder="e.g. 2018 Ford F-150 5.0L"
                    className="mt-1 w-full rounded-sm border border-border bg-input px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Part You Need
                  </label>
                  <textarea
                    required
                    name="part"
                    rows={4}
                    placeholder="Describe the part, condition preference (OEM / aftermarket / refurbished), VIN if known."
                    className="mt-1 w-full rounded-sm border border-border bg-input px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-4 font-display text-lg tracking-wider text-primary-foreground transition-all hover:bg-primary-glow red-glow"
                >
                  <Send className="h-4 w-4" /> REQUEST CALLBACK
                </button>
                <p className="text-center text-[10px] uppercase tracking-widest text-muted-foreground">
                  No spam. Your details are used only to contact you about parts.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
