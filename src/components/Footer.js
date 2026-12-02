import Link from "next/link";
import Logo from "./Logo";
import { nav, products, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-surface-inverse text-on-inverse-muted">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-6">{site.description}</p>
          <p className="mt-4 text-sm">
            {site.email} · {site.phone}
          </p>
        </div>
        <FooterCol title="Platform" items={products.map((p) => ({ label: p.title, href: "/platform" }))} />
        <FooterCol title="Services" items={services.slice(0, 6).map((s) => ({ label: s.title, href: "/services" }))} />
        <FooterCol title="Company" items={[...nav, { href: "/contact", label: "Contact" }]} />
      </div>
      <div className="border-t border-line-inverse">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-on-inverse">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="hover:text-on-inverse">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
