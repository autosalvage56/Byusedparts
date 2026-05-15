import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Phone } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS } from "@/lib/data";

export const Route = createFileRoute("/warranty")({
  head: () => ({
    meta: [
      { title: "Warranty Policy \u2014 Byused Parts" },
      { name: "description", content: "Byused Parts warranty coverage on engines, transmissions and parts \u2014 what is covered, what is not, and how to file a claim." },
    ],
  }),
  component: WarrantyPage,
});

function WarrantyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="WARRANTY POLICY"
      effective="Effective January 1, 2026"
      intro="Every part we sell is inspected, tested and backed by a written warranty printed on your invoice. This page summarises our standard coverage. The terms on your invoice control if there is any conflict."
    >
      <Section title="1. Standard Coverage Periods">
        <ul>
          <li><strong>OEM Engines &amp; Transmissions:</strong> 12-month limited warranty against internal mechanical failure from delivery date.</li>
          <li><strong>Refurbished Engines &amp; Transmissions:</strong> 18- to 24-month powertrain warranty, item-specific.</li>
          <li><strong>Aftermarket Performance Parts:</strong> 12-month manufacturer warranty (or longer where stated).</li>
          <li><strong>Electrical &amp; Wear Items (filters, plugs, batteries):</strong> coverage per manufacturer warranty card.</li>
          <li><strong>Forged Wheels:</strong> 5-year structural warranty against manufacturing defect.</li>
        </ul>
        <p>The exact coverage for your part is listed on its product page and on your invoice.</p>
      </Section>

      <Section title="2. What Is Covered">
        <ul>
          <li>Defects in materials or workmanship under normal use.</li>
          <li>Internal mechanical failure of engines and transmissions (rotating assembly, valvetrain, oil pump, internal seals).</li>
          <li>Premature failure of refurbished assemblies prepared in our workshop.</li>
        </ul>
      </Section>

      <Section title="3. What Is NOT Covered">
        <ul>
          <li>Damage from improper installation, including failure to follow the manufacturer's torque, fluid or break-in procedures.</li>
          <li>Damage caused by overheating, oil starvation, contaminated fuel or coolant, detonation, or racing/competition use.</li>
          <li>Wear items and gaskets installed outside our workshop (timing belts, oil seals, spark plugs, filters, fluids).</li>
          <li>Parts installed in commercial fleet, towing-heavy, or off-road competition applications, unless rated for such use.</li>
          <li>Labour, towing, vehicle rental, lost wages or any incidental/consequential damages.</li>
          <li>Parts modified, machined, or disassembled by anyone other than Byused Parts after delivery.</li>
        </ul>
      </Section>

      <Section title="4. Installation Requirements">
        <p>To preserve warranty coverage, the part must be installed by a licensed mechanic or qualified professional shop. Keep the installation invoice &mdash; we may request it during a claim. Engines and transmissions must be installed with all recommended ancillary updates (thermostat, water pump, coolant, fluids, gaskets, filter).</p>
      </Section>

      <Section title="5. How to File a Claim">
        <ol>
          <li><strong>Stop driving the vehicle</strong> and document the symptoms.</li>
          <li>Call us at <a href={PHONE_HREF}>{PHONE}</a> within the warranty period to open a claim and receive a Return Authorization (RA) number.</li>
          <li>Email diagnostic notes, photos and the installer's invoice to <a href={EMAIL_HREF}>{EMAIL}</a>, referencing your RA number.</li>
          <li>Ship the part (freight pre-paid) using the RA-supplied label to our Detroit facility. Cores must be drained.</li>
          <li>We inspect and respond within 10 business days. Approved claims are remedied by repair, replacement or refund at our discretion.</li>
        </ol>
      </Section>

      <Section title="6. Core Returns">
        <p>Where a part carries a refundable core charge, the original unit must be returned within 30 days of delivery, drained of fluids, in rebuildable condition, and on the original pallet. Core refunds are issued within 10 business days of inspection.</p>
      </Section>

      <Section title="7. Limitation of Liability">
        <p>The remedies set out above are your exclusive remedy for any warranty claim. Byused Parts' total liability is limited to the purchase price of the part. We are not liable for labour, towing, downtime, lost profits or other incidental or consequential damages, to the maximum extent permitted by U.S. law.</p>
      </Section>

      <Section title="8. Non-Transferable">
        <p>This warranty is offered solely to the original purchaser on the original invoice and is not transferable to subsequent owners of the part or vehicle.</p>
      </Section>

      <Section title="9. Contact Warranty Desk">
        <ul>
          <li><strong>Phone:</strong> <a href={PHONE_HREF}>{PHONE}</a></li>
          <li><strong>Email:</strong> <a href={EMAIL_HREF}>{EMAIL}</a></li>
          <li><strong>Mail:</strong> Byused Parts LLC &mdash; Warranty Desk, {ADDRESS}</li>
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
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground [&_a]:text-primary [&_a:hover]:underline [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5">
        {children}
      </div>
    </section>
  );
}
