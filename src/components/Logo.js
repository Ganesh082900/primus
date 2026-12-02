import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
      <span className="grid h-8 w-8 place-items-center rounded-sm bg-brand-gradient font-bold text-on-primary">
        P
      </span>
      <span className={`text-xl font-bold tracking-tight ${light ? "text-on-inverse" : "text-heading"}`}>{site.name}</span>
    </Link>
  );
}
