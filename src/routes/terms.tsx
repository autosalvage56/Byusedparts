import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Phone } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS } from "@/lib/data";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service \u2014 Byused Parts" },
      { name: "description", content: "The terms governing your use of the Byused Parts website and any orders placed with Byused Parts LLC." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="TERMS OF SERVICE"
      effective="Effective January 1, 2026"
      intro="These Terms govern your access to and use of the Byused Parts website, as well as any quote, order, or transaction with Byused Parts LLC. By using the site or placing an order, you agree to be bound by these Terms."
    >
      <Section title="1. About Byused Parts">
        <p>Byused Parts LLC ("Byused Parts," "we," "us") is a U.S. auto parts dealer operating a phone-direct counter for OEM, aftermarket and refurbished automotive components. Our principal place of business is {ADDRESS}.</p>
      </Section>

      <Section title="2. Phone-Direct Orders">
        <p>The website is a catalog only. <strong>All orders are placed by phone</strong> with a parts specialist. Listing a part on the site is an invitation to inquire, not an offer to sell. No contract is formed until we confirm fitment, lock in pricing and accept payment over the phone.</p>
      </Section>

      <Section title="3. Pricing, Payment &amp; Taxes">
        <ul>
          <li>Prices shown on the website are estimates in U.S. dollars and may change without notice.</li>
          <li>Final pricing is confirmed by the specialist at the time of order and includes any applicable shipping, core charges and sales tax.</li>
          <li>We accept major credit cards, debit cards and verified bank transfers. We do not store full card numbers.</li>
          <li>Sales tax is collected in states where Byused Parts has a tax nexus, per applicable law.</li>
        </ul>
      </Section>

      <Section title="4. Fitment &amp; Compatibility">
        <p>Our specialists verify fitment against the year, make, model, engine code and (when available) VIN you provide. You are responsible for supplying accurate vehicle information. We are not liable for parts ordered using inaccurate vehicle data.</p>
      </Section>

      <Section title="5. Shipping &amp; Delivery">
        <ul>
          <li>In-stock orders typically dispatch same-day or next business day; transit time is 2&ndash;6 business days within the contiguous United States.</li>
          <li>Large freight items (engines, transmissions) ship via LTL freight; the carrier will contact you to schedule delivery.</li>
          <li>Risk of loss passes to you upon carrier pickup. We will assist in filing carrier claims for damage in transit.</li>
        </ul>
      </Section>

      <Section title="6. Returns &amp; Core Charges">
        <ul>
          <li>Returns are accepted within 30 days of delivery, in original condition and packaging, with a restocking fee that varies by item class (typically 15&ndash;25%).</li>
          <li>Electrical components and special-order items are non-returnable unless defective.</li>
          <li>Refurbished assemblies may carry a refundable core charge. Cores must be returned within 30 days, drained, and in rebuildable condition.</li>
        </ul>
      </Section>

      <Section title="7. Warranty">
        <p>Warranty coverage varies by item and is stated on each product. Full terms are described on our <Link to="/warranty">Warranty</Link> page and on the invoice.</p>
      </Section>

      <Section title="8. Acceptable Use">
        <p>You agree not to: misrepresent your identity or vehicle, abuse our specialists, attempt to disrupt the website, scrape our content, or use the site to violate any U.S. federal, state or local law.</p>
      </Section>

      <Section title="9. Intellectual Property">
        <p>All content on this site &mdash; including text, graphics, logos and photography &mdash; is owned by or licensed to Byused Parts LLC and is protected by U.S. copyright and trademark law. You may not reproduce or republish content without written permission.</p>
      </Section>

      <Section title="10. Disclaimers">
        <p>The website is provided "as is." To the maximum extent permitted by law, Byused Parts disclaims all implied warranties of merchantability and fitness for a particular purpose with respect to website content. Parts sold are covered by the express warranty stated on each invoice.</p>
      </Section>

      <Section title="11. Limitation of Liability">
        <p>Our total liability for any claim arising from a part or transaction is limited to the price paid for that part. We are not liable for incidental, consequential or indirect damages (including labour costs, lost profits, or vehicle downtime) to the maximum extent permitted by law.</p>
      </Section>

      <Section title="12. Governing Law &amp; Disputes">
        <p>These Terms are governed by the laws of the State of Michigan, without regard to conflict-of-law principles. Any dispute will be resolved in the state or federal courts located in Wayne County, Michigan.</p>
      </Section>

      <Section title="13. Changes to These Terms">
        <p>We may update these Terms at any time. The "Effective" date will reflect the latest revision. Continued use of the website or placement of new orders constitutes acceptance of the updated Terms.</p>
      </Section>

      <Section title="14. Contact">
        <p>Questions? Reach our team:</p>
        <ul>
          <li><strong>Phone:</strong> <a href={PHONE_HREF}>{PHONE}</a></li>
          <li><strong>Email:</strong> <a href={EMAIL_HREF}>{EMAIL}</a></li>
          <li><strong>Mail:</strong> Byused Parts LLC, {ADDRESS}</li>
        </ul>
      </Section>
    </LegalLayout>
  );
}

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
