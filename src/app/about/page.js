import { Cta, PageHero, SectionHeading, Stats } from "@/components/Sections";
import { values } from "@/lib/site";

export const metadata = {
  title: "About",
  description: "Primus is built by technologists, designers and strategists who believe commerce should be simple.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Where creativity, technology and strategy meet"
        text="We started Primus because retailers were juggling too many vendors. Our mission is to give every brand one partner for all of its commerce needs."
      />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} eyebrow="Our story" title="Built by passionate builders" />
          </div>
          <div className="text-lead space-y-4 text-body">
            <p>
              Primus brings together product engineers, designers, marketers and data analysts under one roof. We build
              the software, run the services and deliver the insights that modern retail brands need to win.
            </p>
            <p>
              Today we power hundreds of brands and thousands of storefronts—from single-store boutiques to nationwide
              chains—helping them deliver beautiful, seamless experiences across every touchpoint.
            </p>
          </div>
        </div>
      </section>
      <Stats />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What drives us" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card">
                <h3 className="text-lg font-semibold text-heading">{v.title}</h3>
                <p className="mt-2 text-sm leading-6 text-body">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
