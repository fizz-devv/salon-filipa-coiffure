import type { Metadata } from "next";
import Image from "next/image";
import { Clock, ExternalLink, Mail, MapPin, Phone, Star } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Accès",
  description: `Adresse, horaires et prise de rendez-vous au ${SITE.name}, ${SITE.address.full}. Téléphone : ${SITE.contact.phoneDisplay}.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 md:pb-24">
      <header className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay">
          Accès & Rendez-vous
        </p>
        <h1 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-walnut sm:text-5xl">
          Contacter le salon
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-warm">
          Pour réserver votre créneau ou poser une question, contactez
          directement {SITE.name} par téléphone ou par e-mail.
        </p>
      </header>

      <div className="mt-12 grid gap-8 md:grid-cols-12">
        {/* Left: NAP + direct actions */}
        <section className="space-y-6 rounded-3xl border border-sand-line bg-cream p-7 sm:p-9 md:col-span-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-muted">
              Adresse
            </p>
            <p className="font-display mt-2 text-2xl font-normal text-walnut">
              {SITE.address.street}
            </p>
            <p className="text-base text-stone-warm">
              {SITE.address.postalCode} {SITE.address.city} ({SITE.address.region})
            </p>
          </div>

          <div className="space-y-3 border-t border-sand-line pt-6">
            <a
              href={SITE.contact.phoneHref}
              className="flex items-center gap-3 rounded-2xl bg-sage px-5 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
            >
              <Phone className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <span>{SITE.contact.phoneDisplay}</span>
            </a>

            <a
              href={SITE.contact.emailHref}
              className="flex items-center gap-3 rounded-2xl border border-sand-line bg-oat/70 px-5 py-3.5 text-sm font-medium text-walnut transition-colors hover:bg-oat"
            >
              <Mail className="h-4.5 w-4.5 shrink-0 text-sage" aria-hidden="true" />
              <span className="break-all">{SITE.contact.email}</span>
            </a>

            <a
              href={SITE.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-sand-line bg-cream px-5 py-3.5 text-sm font-medium text-walnut transition-colors hover:bg-oat"
            >
              <span className="inline-flex items-center gap-3">
                <MapPin className="h-4.5 w-4.5 shrink-0 text-clay" aria-hidden="true" />
                <span>Ouvrir dans Google Maps</span>
              </span>
              <ExternalLink className="h-4 w-4 text-stone-muted" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-sand-line pt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-umber">
              <Star
                className="h-3.5 w-3.5 fill-clay text-clay"
                aria-hidden="true"
              />
              {SITE.rating.label} · {SITE.rating.count} avis{" "}
              {SITE.rating.source}
            </span>
          </div>
        </section>

        {/* Right: Opening hours */}
        <section className="rounded-3xl border border-sand-line bg-oat/70 p-7 sm:p-9 md:col-span-6">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4.5 w-4.5 text-sage" aria-hidden="true" />
            <h2 className="font-display text-2xl font-normal text-walnut">
              Horaires d&apos;ouverture
            </h2>
          </div>

          <ul className="mt-6 divide-y divide-sand-line">
            {SITE.openingHours.map((row) => (
              <li
                key={row.day}
                className="flex items-baseline justify-between gap-4 py-3 text-sm"
              >
                <span className="font-medium text-walnut">{row.day}</span>
                <span
                  className={
                    row.closed
                      ? "text-stone-muted"
                      : row.byAppointment
                        ? "text-right font-medium text-clay"
                        : "text-right font-medium text-sage"
                  }
                >
                  {row.hours}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-6 rounded-2xl bg-cream/90 px-4 py-3 text-xs leading-relaxed text-stone-warm">
            Possibilité de rendez-vous le dimanche pour les cérémonies.
          </p>
        </section>
      </div>

      {/* Block 3: Authentic interior view */}
      <section className="mt-10 overflow-hidden rounded-3xl border border-sand-line bg-cream">
        <div className="grid items-center md:grid-cols-12">
          <div className="relative aspect-[4/3] w-full md:col-span-7">
            <Image
              src={SITE.media.interiorImage}
              alt={SITE.media.interiorAlt}
              fill
              sizes="(max-width: 768px) 94vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="space-y-3 p-7 sm:p-9 md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
              Le lieu
            </p>
            <h2 className="font-display text-2xl font-normal text-walnut">
              Un salon lumineux à {SITE.address.city}
            </h2>
            <p className="text-sm leading-relaxed text-stone-warm">
              Deux postes de coiffage, un bac de lavage dédié et un espace
              d&apos;attente calme au {SITE.address.street}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
