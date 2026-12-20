import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Star,
} from "lucide-react";
import { SalonVisualFrame } from "@/components/SalonVisualFrame";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Block 1: Warm editorial split hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14 md:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sand-line bg-oat/90 px-3.5 py-1.5 text-xs font-medium text-umber">
              <Star
                className="h-3.5 w-3.5 fill-clay text-clay"
                aria-hidden="true"
              />
              <span>
                {SITE.rating.label} · {SITE.rating.count} avis{" "}
                {SITE.rating.source}
              </span>
              <span className="text-sand-deep" aria-hidden="true">
                |
              </span>
              <span>{SITE.address.city}</span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-walnut sm:text-5xl lg:text-[54px]">
              Un salon de coiffure{" "}
              <span className="italic text-sage">mixte et naturel</span> à{" "}
              {SITE.address.city}.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-warm sm:text-lg">
              Femme, homme et enfant : coupes, couleurs naturelles, permanentes
              et coiffures de cérémonie le dimanche sur rendez-vous.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SITE.contact.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full bg-sage px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Appeler · {SITE.contact.phoneDisplay}</span>
              </a>
              <Link
                href="/prestations"
                className="inline-flex items-center gap-2 rounded-full border border-sand-deep bg-cream px-6 py-3 text-sm font-medium text-walnut transition-colors hover:border-sage hover:bg-oat"
              >
                <span>Découvrir les prestations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SalonVisualFrame />
          </div>
        </div>
      </section>

      {/* Block 2: Compact 3-pillar overview */}
      <section className="border-y border-sand-line bg-oat/55">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-soft text-sage">
                <Scissors className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-normal text-walnut">
                Coiffure mixte
              </h2>
              <p className="text-sm leading-relaxed text-stone-warm">
                Coupes femme, homme et enfant, ainsi que permanentes dans un
                espace lumineux et intimiste.
              </p>
            </div>

            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-clay-soft text-clay">
                <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-normal text-walnut">
                Couleurs naturelles
              </h2>
              <p className="text-sm leading-relaxed text-stone-warm">
                Colorations naturelles adaptées à votre chevelure, et sélection
                de produits disponibles au salon.
              </p>
            </div>

            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-soft text-sage">
                <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-normal text-walnut">
                Cérémonies
              </h2>
              <p className="text-sm leading-relaxed text-stone-warm">
                Possibilité d&apos;ouverture le dimanche sur rendez-vous pour
                les mariages et événements.
              </p>
              <Link
                href="/ceremonies"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-sage transition-colors hover:text-clay"
              >
                <span>En savoir plus</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Block 3: Practical strip (address + verified hours + Google Maps) */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-sand-line bg-cream p-7 sm:p-10 md:flex-row md:items-center">
          <div className="space-y-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
              Venir au salon
            </p>
            <h2 className="font-display text-2xl font-normal text-walnut sm:text-3xl">
              {SITE.address.street}, {SITE.address.postalCode}{" "}
              {SITE.address.city}
            </h2>
            <p className="inline-flex items-start gap-2 text-sm text-stone-warm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
              <span>
                {SITE.hoursSummary} · Dimanche sur rendez-vous (cérémonies)
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:shrink-0">
            <a
              href={SITE.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Itinéraire</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-sand-deep bg-cream px-5 py-3 text-sm font-medium text-walnut transition-colors hover:bg-oat"
            >
              <span>Horaires & contact</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
