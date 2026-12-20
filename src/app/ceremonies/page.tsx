import type { Metadata } from "next";
import { CalendarHeart, Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cérémonies",
  description: `Coiffures de cérémonie et ouverture le dimanche sur rendez-vous chez ${SITE.name} à ${SITE.address.city}.`,
  alternates: {
    canonical: "/ceremonies",
  },
};

export default function CeremoniesPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 md:pb-24">
      {/* Block 1: Dedicated editorial header */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay">
            Sur rendez-vous
          </p>
          <h1 className="font-display mt-3 text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-walnut sm:text-5xl">
            Cérémonies &{" "}
            <span className="italic text-sage-dark">dimanche sur demande</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-stone-warm">
            Pour un mariage, une réception ou une occasion particulière, le{" "}
            {SITE.name} ouvre également le dimanche sur rendez-vous afin de vous
            préparer sereinement.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-sand-line bg-oat p-8 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream text-clay">
              <CalendarHeart className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="font-display mt-4 text-2xl italic text-walnut">
              Dimanche
            </p>
            <p className="mt-1 text-sm text-stone-warm">
              Ouverture dédiée aux cérémonies, uniquement sur rendez-vous
              préalable.
            </p>
          </div>
        </div>
      </section>

      {/* Block 2: Simple booking steps */}
      <section className="mt-14 rounded-3xl border border-sand-line bg-cream p-7 sm:p-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg italic text-clay">1.</p>
            <h2 className="mt-1 text-base font-semibold text-walnut">
              Indiquez votre date
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-warm">
              Contactez le salon par téléphone ou par e-mail avec la date de
              votre événement.
            </p>
          </div>
          <div>
            <p className="font-display text-lg italic text-clay">2.</p>
            <h2 className="mt-1 text-base font-semibold text-walnut">
              Échange personnalisé
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-warm">
              Nous définissons ensemble la coiffure souhaitée et le créneau qui
              vous convient.
            </p>
          </div>
          <div>
            <p className="font-display text-lg italic text-clay">3.</p>
            <h2 className="mt-1 text-base font-semibold text-walnut">
              Préparation au salon
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-warm">
              Rendez-vous au {SITE.address.street} à {SITE.address.city}.
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap gap-3 border-t border-sand-line pt-7">
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Appeler le {SITE.contact.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${SITE.contact.email}?subject=${encodeURIComponent(
              "Renseignements coiffure de cérémonie"
            )}`}
            className="inline-flex items-center gap-2 rounded-full border border-sand-deep bg-cream px-6 py-3 text-sm font-medium text-walnut transition-colors hover:bg-oat"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{SITE.contact.email}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
