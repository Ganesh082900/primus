import { Cta, FeatureCard, PageHero, Process } from "@/components/Sections";
import { services } from "@/lib/site";

export const metadata = {
  title: "Services",
  description: "Custom software, web design, AI, marketing, integrations, logistics, cloud and support services.",
};

const tech = ["Next.js", "React", "Node.js", "Python", "Flutter", "React Native", "AWS", "Azure", "PostgreSQL", "OpenAI"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Experts for every part of your digital business"
        text="Senior engineers, designers and marketers who turn strategy into products and products into growth."
      />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <FeatureCard key={s.title} {...s} />
          ))}
        </div>
      </section>
      <section className="section bg-surface-muted">
        <div className="container-x text-center">
          <p className="eyebrow">Technologies we use</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {tech.map((t) => (
              <span key={t} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-body-strong">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <Cta />
    </>
  );
}
