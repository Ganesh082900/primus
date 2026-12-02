import { Cta, Faq, PageHero, Pricing, SectionHeading } from "@/components/Sections";

export const metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for businesses of every size.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple pricing that scales with you"
        text="Start small, add channels and services as you grow. Every plan includes onboarding and free updates."
      />
      <section className="section">
        <div className="container-x">
          <Pricing />
        </div>
      </section>
      <section className="section bg-surface-muted">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-12">
            <Faq />
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
