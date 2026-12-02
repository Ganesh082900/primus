import Link from "next/link";
import Icon from "@/components/Icon";
import { Process } from "@/components/Sections";

const handoffs = [
  ["Storefront", "A shopper reserves the last jacket online.", "The catalog shows which branch has the right size. A reservation holds that unit so the shop floor doesn't sell it twice."],
  ["Store floor", "The right branch gets the pickup request.", "Staff see the size, colour and order reference together. They can pack the jacket and mark it ready without re-entering the order."],
  ["Customer care", "The shopper knows when to come in.", "A pickup update points the shopper to the right counter. If plans change, support can work from the same order record."],
  ["Planning", "A pickup becomes a buying signal.", "Compare reservations with completed pickups by branch. A pattern of missed pickups might call for better reminders, not more stock."],
];

const paths = [
  ["01", "Launch a sales channel", "Choose a storefront, point of sale or self-service experience that fits how your customers shop.", "/platform", "Explore the platform"],
  ["02", "Connect the tools you own", "Start with the handoff your team handles in a spreadsheet. Map the integration before replacing the system.", "/services", "Explore development services"],
  ["03", "Adapt to your industry", "A fashion pickup, a cafe order and a grocery delivery need different workflows. Find the one closest to yours.", "/solutions", "Explore retail solutions"],
];

export default function Home() {
  return (
    <>
      <section className="hero-bg border-b border-line">
        <div className="container-x hero-y grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Primus / Connected commerce</p>
            <h1 className="text-display mt-5 font-bold text-heading">One order. <span className="text-gradient">Both sides of the counter.</span></h1>
            <p className="text-lead mt-6 max-w-xl text-body">Your shopper sees a jacket they want. Your team sees stock, a pickup and a dozen moving parts. Primus brings the storefront, software and people behind that order together.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#order-story" className="btn-primary">Follow the order <span aria-hidden="true">&darr;</span></a>
              <a href="#starting-points" className="btn-secondary">Find my starting point</a>
            </div>
          </div>
          <figure className="order-ticket overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
            <figcaption className="flex items-center justify-between gap-3 bg-surface-inverse px-6 py-4 font-mono text-xs uppercase tracking-widest text-on-inverse"><span>Primus / Field notes</span><span>Example 001</span></figcaption>
            <div className="p-6 sm:p-9">
              <p className="eyebrow">Pickup slip</p><p className="mt-2 text-3xl font-bold text-heading">Canvas jacket</p>
              <p className="mt-2 text-body">Olive / Medium / Qty 1</p>
              <div className="my-6 border-t border-dashed border-line-strong" />
              <ol className="grid grid-cols-3 gap-2" aria-label="Example order progress">
                {["Reserved", "Packed", "Collected"].map((label, i) => <li key={label} className="ticket-stop border-t-2 border-primary pt-3 text-sm font-semibold text-heading"><span className="mb-1 block font-mono text-xs text-muted">0{i + 1}</span>{label}</li>)}
              </ol>
            </div>
          </figure>
        </div>
      </section>
      <section id="order-story" className="section scroll-mt-16">
        <div className="container-x grid items-start gap-8 lg:grid-cols-2">
          <div><p className="eyebrow">Inside the order / Illustrative workflow</p><h2 className="text-title mt-3 max-w-md font-bold text-heading">Four teams. The same jacket.</h2><p className="mt-4 max-w-md text-body">Open each handoff to see what changes for the next person in line.</p></div>
          <div className="border-t border-line">
            {handoffs.map(([team, title, text], i) => (
              <details key={team} name="order-handoff" open={i === 0} className="group border-b border-line py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4"><span><span className="block font-mono text-xs text-primary">0{i + 1} / {team}</span><span className="mt-2 block text-lg font-semibold text-heading">{title}</span></span><span aria-hidden="true" className="text-primary motion-safe:transition-transform group-open:rotate-45">+</span></summary>
                <p className="handoff-copy mt-3 max-w-lg text-body">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="starting-points" className="section scroll-mt-16 bg-surface-muted"><div className="container-x">
        <p className="eyebrow">Plan your project</p><h2 className="text-title mt-3 font-bold text-heading">Which part needs work first?</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{paths.map(([number, title, text, href, label]) => (
          <Link key={href} href={href} className="card flex flex-col"><span className="font-mono text-sm text-primary">{number} /</span><h3 className="mt-5 text-xl font-semibold text-heading">{title}</h3><p className="my-4 flex-1 text-body">{text}</p><span className="flex items-center gap-2 font-semibold text-primary">{label}<Icon name="arrow" className="h-4 w-4" /></span></Link>
        ))}</div>
      </div></section>
      <Process />
      <section className="section bg-surface-inverse text-on-inverse"><div className="container-x"><h2 className="text-title font-bold">Bring us one tricky handoff.</h2><p className="text-lead my-5 max-w-xl text-on-inverse-muted">Tell us where an order gets stuck today and what a better experience would look like for your team.</p><Link href="/contact" className="btn-inverse">Discuss your workflow</Link></div></section>
    </>
  );
}
