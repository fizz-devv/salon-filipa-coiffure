"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand-line bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-baseline gap-2.5 whitespace-nowrap"
          aria-label="Salon Filipa Coiffure — Accueil"
        >
          <span className="font-display text-[26px] font-medium italic tracking-[-0.02em] text-walnut transition-colors group-hover:text-sage">
            {SITE.shortName}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone-muted">
            Coiffure · {SITE.address.city}
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  active
                    ? "bg-sage-soft font-medium text-sage-dark"
                    : "text-stone-warm hover:bg-oat hover:text-walnut"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE.contact.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-line bg-cream text-walnut transition-colors hover:bg-oat md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? (
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          ) : (
            <Menu className="h-4.5 w-4.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="border-t border-sand-line bg-cream px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base transition-colors ${
                    active
                      ? "bg-sage-soft font-medium text-sage-dark"
                      : "text-umber hover:bg-oat"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
