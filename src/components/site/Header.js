"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect, useCallback } from "react";
import { X, Mail, FileText, RotateCcw, ArrowUpRight } from "lucide-react";
import Monogram from "./Monogram";
import Squiggle from "./Squiggle";
import { exploreLinks, storyLinks, socialLinks } from "./nav";
import { useSession } from "@/components/ask/SessionProvider";
import { profile } from "@/content/index.js";

function Tab({ href, active, children }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative inline-flex min-h-[44px] items-center px-4 text-[15px] font-medium transition-colors duration-200 ${
        active ? "text-ink" : "text-ink-muted hover:text-ink"
      }`}
    >
      {children}
      <Squiggle
        className={`absolute bottom-[5px] left-1/2 h-[7px] w-[42px] -translate-x-1/2 transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`}
      />
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const onRewind = pathname.startsWith("/rewind");
  const onAsk = pathname === "/" || pathname.startsWith("/ask");
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const session = useSession();

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    // Close the drawer after navigating.
    if (dialogRef.current?.open) dialogRef.current.close();
  }, [pathname]);

  const openDrawer = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b-[1.5px] border-ink bg-ivory/95 pt-[env(safe-area-inset-top)] backdrop-blur-[2px] supports-[backdrop-filter]:bg-ivory/90">
      <div className="relative mx-auto flex h-[var(--header-h)] max-w-[1440px] items-center justify-between px-3 sm:px-5">
        <Link href="/" className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2.5 rounded-lg" aria-label={`${profile.name}, home`}>
          <Monogram className="h-9 w-9" />
          <span className="hidden text-[15px] font-medium tracking-tight xl:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center rounded-full">
            <Tab href="/" active={onAsk}>Ask</Tab>
            <Tab href="/rewind/" active={onRewind}>Rewind</Tab>
          </div>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/resume/"
            aria-current={pathname.startsWith("/resume") ? "page" : undefined}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-full px-3 text-[15px] text-ink-soft hover:text-ink md:inline-flex"
          >
            <FileText className="h-4 w-4" aria-hidden="true" /> Résumé
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="hidden min-h-[40px] items-center gap-1.5 rounded-[6px] border-[1.5px] border-ink px-3 text-[15px] text-ink hover:border-cobalt hover:text-cobalt-dark md:inline-flex"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Contact
          </a>
          <button
            ref={openerRef}
            type="button"
            onClick={openDrawer}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-drawer"
            className="inline-flex h-11 items-center gap-2 rounded-[6px] px-2.5 font-mono text-[13px] uppercase tracking-[0.08em] text-ink hover:bg-white sm:px-3"
          >
            <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
              <span className="h-[5px] w-[5px] bg-ink" />
              <span className="h-[5px] w-[5px] bg-garnet" />
              <span className="h-[5px] w-[5px] bg-cobalt" />
              <span className="h-[5px] w-[5px] bg-gold" />
            </span>
            <span className="hidden sm:inline">Index</span>
            <span className="sr-only sm:hidden">Index</span>
          </button>
        </div>
      </div>

      <dialog
        id="site-drawer"
        ref={dialogRef}
        aria-label="Index"
        onClose={() => {
          setOpen(false);
          openerRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[min(88vw,360px)] max-w-none border-l border-line bg-ivory p-0 text-ink shadow-xl"
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 pb-[calc(env(safe-area-inset-bottom)+24px)] pt-[calc(env(safe-area-inset-top)+12px)]">
          <div className="flex items-center justify-between">
            <span className="kicker">Index</span>
            <button type="button" onClick={close} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-paper" autoFocus>
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Close index</span>
            </button>
          </div>

          {onAsk && session.turns.length > 0 && (
            <button
              type="button"
              onClick={() => {
                session.startOver();
                close();
              }}
              className="btn-quiet mt-4 w-full justify-start"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start over
            </button>
          )}

          <nav aria-label="Explore" className="mt-6">
            <h2 className="kicker mb-2">Explore</h2>
            <ul>
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="flex min-h-[44px] items-center rounded-lg px-2 text-[16px] hover:bg-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Stories" className="mt-6">
            <h2 className="kicker mb-2">Stories</h2>
            <ul>
              {storyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="flex min-h-[44px] items-center rounded-lg px-2 text-[16px] hover:bg-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/rewind/" onClick={close} className="flex min-h-[44px] items-center rounded-lg px-2 text-[16px] hover:bg-paper">
                  Rewind: every year
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-auto pt-8">
            <h2 className="kicker mb-2">Elsewhere</h2>
            <ul className="space-y-1">
              {socialLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="flex min-h-[44px] items-center justify-between rounded-lg px-2 text-[16px] hover:bg-paper">
                    <span>{l.label}</span>
                    <span className="flex items-center gap-1 text-sm text-ink-muted">
                      {l.detail}
                      {!l.href.startsWith("mailto") && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </header>
  );
}
