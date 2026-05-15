import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Phone } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS } from "@/lib/data";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy \u2014 Byused Parts" },
      { name: "description", content: "How Byused Parts collects, uses and protects the personal information you share when ordering auto parts." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="PRIVACY POLICY"
      effective="Effective January 1, 2026"
      intro="Byused Parts LLC respects your privacy. This policy explains what information we collect, how we use it, and the choices you have. By calling us or using this website, you agree to the practices described below."
    >
      <Section title="1. Information We Collect">
        <p>We collect only the information needed to fulfil your parts inquiry and ship your order:</p>
        <ul>
          <li><strong>Contact details</strong> &mdash; name, phone, email and shipping address you provide when you call or submit a callback request.</li>
          <li><strong>Vehicle details</strong> &mdash; year, make, model, engine code and VIN (when supplied) for fitment verification.</li>
          <li><strong>Order details</strong> &mdash; parts requested, pricing quoted, payment confirmation reference (we do not store full card numbers), and shipping carrier tracking.</li>
          <li><strong>Site usage</strong> &mdash; anonymised analytics such as pages viewed, browser type and approximate location, gathered via cookies.</li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <ul>
          <li>To confirm part fitment, prepare quotes and process orders placed by phone.</li>
          <li>To arrange shipping, returns, warranty claims and customer support.</li>
          <li>To send order updates, callback responses and (with consent) inventory alerts.</li>
          <li>To prevent fraud, enforce our terms and comply with U.S. legal obligations.</li>
        </ul>
      </Section>

      <Section title="3. Information Sharing">
        <p>We do not sell your personal information. We share data only with:</p>
        <ul>
          <li>Shipping carriers (UPS, FedEx, freight lines) to deliver your order.</li>
          <li>Payment processors to authorise transactions through PCI-compliant terminals.</li>
          <li>Suppliers and warehouses fulfilling specific drop-ship items, limited to fulfilment data.</li>
          <li>Law enforcement when legally required by U.S. courts or regulators.</li>
        </ul>
      </Section>

      <Section title="4. Cookies &amp; Analytics">
        <p>We use first-party cookies to remember your cart, plus privacy-respecting analytics to understand site performance. You may disable cookies in your browser; some features (like the cart) will stop working.</p>
      </Section>

      <Section title="5. Data Retention">
        <p>Order and warranty records are retained for the life of the warranty plus seven (7) years for tax and accounting purposes. Marketing emails are kept until you unsubscribe.</p>
      </Section>

      <Section title="6. Your Rights">
        <p>You may request access to, correction of, or deletion of the personal information we hold about you. California residents have additional rights under the CCPA, including the right to know what is collected and to opt out of any sale (note: we do not sell data).</p>
      </Section>

      <Section title="7. Security">
        <p>We use industry-standard safeguards &mdash; encrypted connections (HTTPS), restricted internal access, and PCI-compliant payment processors. No system is perfectly secure; if you suspect unauthorised use, contact us immediately.</p>
      </Section>

      <Section title="8. Children">
        <p>This site is intended for adults purchasing automotive parts. We do not knowingly collect information from anyone under 16.</p>
      </Section>

      <Section title="9. Changes to This Policy">
        <p>We may update this policy from time to time. The "Effective" date at the top will reflect the latest revision. Material changes will be noted on the website.</p>
      </Section>

      <Section title="10. Contact Us">
        <p>Questions about this policy? Reach our team:</p>
        <ul>
          <li><strong>Phone:</strong> <a href={PHONE_HREF} className="text-primary hover:underline">{PHONE}</a></li>
          <li><strong>Email:</strong> <a href={EMAIL_HREF} className="text-primary hover:underline">{EMAIL}</a></li>
          <li><strong>Mail:</strong> Byused Parts LLC, {ADDRESS}</li>
        </ul>
      </Section>
    </LegalLayout>
  );
}

/* Shared layout & section primitives, kept local to keep route file self-contained. */
function LegalLayout({
  eyebrow, title, effective, intro, children,
}: {
  eyebrow: string;
  title: string;
  effective: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-xs font-bold uppercase tracking-[0.4em] text-primary">{eyebrow}</div>
        <h1 className="mt-3 font-display text-5xl tracking-wider sm:text-7xl">
          <span className="text-gradient-red">{title}</span>
        </h1>
        <div className="mt-3 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span>{effective}</span>
        </div>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">{intro}</p>

        <div className="mt-12 space-y-10">{children}</div>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-sm border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Questions?</div>
            <div className="mt-1 font-display text-2xl tracking-wider">Call a specialist</div>
          </div>
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-display text-sm tracking-widest text-primary-foreground transition-all hover:bg-primary-glow red-glow"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/privacy" className="hover:text-primary">Privacy</Link>
          <Link to="/terms" className="hover:text-primary">Terms</Link>
          <Link to="/warranty" className="hover:text-primary">Warranty</Link>
          <Link to="/contact" className="hover:text-primary">Contact</Link>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl tracking-wider text-foreground sm:text-3xl">{title}</h2>
      <div className="mt-2 h-px w-12 bg-primary" />
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground [&_a]:text-primary [&_a:hover]:underline [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
