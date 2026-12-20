import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prestations",
  description: `Coupes mixtes femme, homme et enfant, couleurs naturelles et permanentes chez ${SITE.name} à ${SITE.address.city}.`,
  alternates: {
    canonical: "/prestations",
  },
};

export default function PrestationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 md:pb-24">
      {/* Block 1: Intro header */}
      <header className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay">
          Au salon
        </p>
        <h1 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-walnut sm:text-5xl">
          Prestations de coiffure
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-warm">
          Les tarifs précis sont établis au salon selon la longueur, l&apos;épaisseur
          et la nature du cheveu.
        </p>
      </header>

      {/* Block 2: Indexed editorial list */}
      <section className="mt-12 border-t border-sand-line">
        {SERVICES.map((service) => (
          <article
            key={service.index}
            className="grid gap-6 border-b border-sand-line py-9 md:grid-cols-12 md:gap-8 md:py-11"
          >
            <div className="md:col-span-5">
              <span className="font-display text-sm italic text-clay">
                {service.index}
              </span>
              <h2 className="font-display mt-1 text-2xl font-normal text-walnut sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-warm">
                {service.description}
              </p>
            </div>

            <div className="md:col-span-7 md:pl-6">
              <ul className="divide-y divide-sand-line/70 rounded-2xl border border-sand-line bg-cream px-6">
                {service.items.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-4 text-sm text-umber"
                  >
                    <span className="font-medium">{item.label}</span>
                    {item.tag ? (
                      <span className="shrink-0 text-xs text-stone-muted">
                        {item.tag}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      {/* Block 3: Calm booking banner */}
      <section className="mt-12 rounded-3xl border border-sand-line bg-oat/75 p-7 sm:p-9">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-normal text-walnut">
              Demander un renseignement ou un rendez-vous
            </h2>
            <p className="mt-1.5 text-sm text-stone-warm">
              Vous préparez un mariage ou une fête ? Découvrez aussi{" "}
              <Link
                href="/ceremonies"
                className="font-medium text-sage-dark underline decoration-sage/40 underline-offset-4 hover:text-clay"
              >
                l&apos;accueil le dimanche sur rendez-vous
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:shrink-0">
            <a
              href={SITE.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE.contact.phoneDisplay}</span>
            </a>
            <a
              href={SITE.contact.emailHref}
              className="inline-flex items-center gap-2 rounded-full border border-sand-deep bg-cream px-5 py-2.5 text-sm font-medium text-walnut transition-colors hover:bg-oat"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Écrire</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
