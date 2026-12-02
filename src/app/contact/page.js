import { PageHero } from "@/components/Sections";
import Icon from "@/components/Icon";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Book a demo or talk to the Primus team.",
};

const details = [
  { icon: "mail", label: "Email", value: site.email },
  { icon: "phone", label: "Phone", value: site.phone },
  { icon: "pin", label: "Office", value: site.address },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something great together"
        text="Tell us about your business and we'll get back within one working day."
      />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="space-y-6">
            {details.map((d) => (
              <div key={d.label} className="flex gap-4">
                <span className="icon-tile">
                  <Icon name={d.icon} />
                </span>
                <div>
                  <p className="text-sm text-muted">{d.label}</p>
                  <p className="font-semibold text-heading">{d.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
