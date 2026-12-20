import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand-line bg-oat/70 pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium italic text-walnut">
              {SITE.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-warm">
              Salon de coiffure mixte à {SITE.address.city} — femme, homme et
              enfant, couleurs naturelles, permanentes et cérémonies le dimanche
              sur rendez-vous.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-sand-line bg-cream px-3 py-1 text-xs font-medium text-walnut">
              <Star
                className="h-3.5 w-3.5 fill-clay text-clay"
                aria-hidden="true"
              />
              <span>
                {SITE.rating.label} · {SITE.rating.count} avis{" "}
                {SITE.rating.source}
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-muted">
              Pages
            </p>
            <ul className="mt-3 space-y-2 text-sm text-umber">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-sage-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-sage-dark"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-muted">
              Coordonnées
            </p>
            <div className="mt-3 space-y-2 text-sm text-umber">
              <p>{SITE.address.full}</p>
              <p>
                <a
                  href={SITE.contact.phoneHref}
                  className="underline decoration-sand-deep underline-offset-4 transition-colors hover:text-sage-dark hover:decoration-sage"
                >
                  {SITE.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE.contact.emailHref}
                  className="break-all underline decoration-sand-deep underline-offset-4 transition-colors hover:text-sage-dark hover:decoration-sage"
                >
                  {SITE.contact.email}
                </a>
              </p>
              <div className="pt-1">
                <a
                  href={SITE.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-dark transition-colors hover:text-clay"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-sand-line pt-6 text-xs text-stone-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Tous droits réservés.
          </p>
          <p>{SITE.hoursSummary}</p>
        </div>
      </div>
    </footer>
  );
}
