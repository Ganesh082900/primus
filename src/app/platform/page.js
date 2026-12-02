import { Cta, FeatureCard, PageHero, SectionHeading, Stats } from "@/components/Sections";
import { products } from "@/lib/site";

export const metadata = {
  title: "Platform",
  description: "Dashboard, POS, ecommerce, QR, kiosk and market intelligence on one AI-powered commerce platform.",
};

const integrations = ["Shopify", "Amazon", "Flipkart", "Razorpay", "Stripe", "Tally", "Zoho", "Shiprocket", "WhatsApp", "Swiggy", "Zomato", "SAP"];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="One platform for every channel you sell on"
        text="Modular, AI-powered software that connects your stores, website, marketplaces and in-store experiences in real time."
      />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <FeatureCard key={p.title} {...p} />
          ))}
        </div>
      </section>
      <Stats />
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Integrations"
            title="Works with the tools you already use"
            text="Deep API integrations with marketplaces, payments, accounting, logistics and delivery partners."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {integrations.map((name) => (
              <div key={name} className="rounded-md border border-line py-5 text-center font-semibold text-body">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
