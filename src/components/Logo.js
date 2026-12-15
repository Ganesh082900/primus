import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
      <span className="grid h-8 w-8 place-items-center rounded-sm bg-brand-gradient font-bold text-on-primary">
        <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5" /></svg>
      </span>
      <span className={`text-xl font-bold tracking-tight ${light ? "text-on-inverse" : "text-heading"}`}>{site.name}</span>
    </Link>
  );
}
