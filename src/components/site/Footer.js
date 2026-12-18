import Link from "next/link";
import { profile } from "@/content/index.js";
import Songket from "./Songket";

export default function Footer() {
  return (
    <footer className="no-print bg-ivory pb-[calc(env(safe-area-inset-bottom)+20px)] text-sm text-ink-muted">
      <Songket className="block" height={10} />
      <div className="h-6" />
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5">
        <div>
          <p className="text-ink">
            {profile.name} · {profile.location}
          </p>
          <p className="mt-0.5 text-[13px]">The diamond band is my nod to songket, the gold-thread weaving from Palembang.</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-1">
          <li><a className="inline-flex min-h-[44px] items-center px-2 hover:text-ink" href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a className="inline-flex min-h-[44px] items-center px-2 hover:text-ink" href={profile.github}>GitHub</a></li>
          <li><a className="inline-flex min-h-[44px] items-center px-2 hover:text-ink" href={profile.linkedin}>LinkedIn</a></li>
          <li><Link className="inline-flex min-h-[44px] items-center px-2 hover:text-ink" href="/resume/">Résumé</Link></li>
        </ul>
      </div>
    </footer>
  );
}
