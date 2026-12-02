import { Cta, PageHero, Testimonials } from "@/components/Sections";
import Icon from "@/components/Icon";
import { solutions } from "@/lib/site";

export const metadata = {
  title: "Solutions",
  description: "Industry-specific omnichannel solutions for fashion, F&B, grocery, electronics, beauty and D2C brands.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Tailored for your industry"
        text="From cozy boutiques to nationwide chains, Primus adapts to the way your business sells."
      />
      <section className="section">
        <div className="container-x space-y-6">
          {solutions.map((s, i) => (
            <div key={s.title} className="card grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
              <span className="text-title font-bold text-primary-soft">0{i + 1}</span>
              <div>
                <h2 className="text-xl font-semibold text-heading">{s.title}</h2>
                <p className="mt-2 text-body">{s.text}</p>
              </div>
              <Icon name="arrow" className="hidden h-6 w-6 text-primary md:block" />
            </div>
          ))}
        </div>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}
