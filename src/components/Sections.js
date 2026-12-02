import Link from "next/link";
import Icon from "./Icon";
import { clients, faqs, plans, stats, steps, testimonials } from "@/lib/site";

export function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="text-title mt-2 font-bold text-heading">{title}</h2>
      {text && <p className="text-lead mt-4 text-body">{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="hero-bg border-b border-line">
      <div className="container-x hero-y text-center">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-display mx-auto mt-3 max-w-3xl font-bold text-heading">{title}</h1>
        <p className="text-lead mx-auto mt-6 max-w-2xl text-body">{text}</p>
      </div>
    </section>
  );
}

export function FeatureCard({ icon, title, text, points }) {
  return (
    <div className="card group">
      <div className="icon-tile transition group-hover:bg-primary group-hover:text-on-primary">
        <Icon name={icon} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-heading">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-body">{text}</p>
      {points && (
        <ul className="mt-4 space-y-2">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm text-body-strong">
              <Icon name="check" className="h-4 w-4 text-accent" />
              {p}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Stats() {
  return (
    <section className="bg-surface-inverse">
      <div className="container-x grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-title font-bold text-on-inverse">{s.value}</p>
            <p className="mt-1 text-sm text-on-inverse-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Clients() {
  return (
    <section className="py-14">
      <div className="container-x">
        <p className="text-center text-sm font-medium text-muted">Trusted by fast-growing retail and D2C brands</p>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {clients.map((c) => (
            <div key={c} className="text-center text-lg font-bold text-subtle transition hover:text-body-strong">
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="How we work" title="From idea to growth in four steps" />
        <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card">
              <span className="text-5xl font-bold text-primary-soft">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-heading">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section bg-surface-muted">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="Loved by brands who sell everywhere" />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card flex flex-col">
              <blockquote className="flex-1 text-body-strong">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid aspect-square w-10 place-items-center rounded-full bg-primary font-semibold text-on-primary">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block font-semibold text-heading">{t.name}</span>
                  <span className="block text-sm text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {plans.map((p) => (
        <div
          key={p.name}
          className={`relative flex flex-col rounded-lg p-8 ${
            p.featured ? "bg-surface-inverse text-on-inverse shadow-2xl ring-2 ring-primary-light" : "card"
          }`}
        >
          {p.featured && (
            <span className="absolute -top-3 left-8 rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-on-primary">
              Most popular
            </span>
          )}
          <h3 className="text-lg font-semibold">{p.name}</h3>
          <p className={`mt-2 text-sm ${p.featured ? "text-on-inverse-muted" : "text-body"}`}>{p.description}</p>
          <p className="mt-6">
            <span className="text-4xl font-bold">{p.price}</span>
            <span className={p.featured ? "text-on-inverse-muted" : "text-muted"}>{p.period}</span>
          </p>
          <ul className="mt-8 flex-1 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Icon name="check" className="h-4 w-4 text-accent" />
                {f}
              </li>
            ))}
          </ul>
          <Link href="/contact" className={`mt-8 ${p.featured ? "btn-primary" : "btn-secondary"}`}>
            {p.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-heading">
            {f.q}
            <span className="ml-4 text-primary transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Cta() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="bg-brand-gradient-strong relative overflow-hidden rounded-xl px-8 py-16 text-center shadow-xl sm:px-16">
          <h2 className="text-title font-bold text-on-primary">Ready to bring all your commerce under one roof?</h2>
          <p className="text-lead mx-auto mt-4 max-w-xl text-on-primary/80">
            Book a free 30-minute strategy call and see how Primus can power your next stage of growth.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-inverse">
              Book a demo
            </Link>
            <Link href="/pricing" className="btn-ghost-inverse">
              View pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
