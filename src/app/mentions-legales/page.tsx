import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales et coordonnées de ${SITE.name} à ${SITE.address.city}.`,
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 md:pb-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay">
        Informations
      </p>
      <h1 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-walnut">
        Mentions légales
      </h1>

      <div className="mt-10 space-y-8 rounded-3xl border border-sand-line bg-cream p-7 text-sm leading-relaxed text-umber sm:p-10">
        <section>
          <h2 className="font-display text-xl text-walnut">Éditeur du site</h2>
          <p className="mt-2">
            <strong>{SITE.legal.entityName}</strong>
            <br />
            {SITE.legal.legalForm}
            <br />
            {SITE.address.full}
            <br />
            Téléphone :{" "}
            <a
              href={SITE.contact.phoneHref}
              className="underline underline-offset-4"
            >
              {SITE.contact.phoneDisplay}
            </a>
            <br />
            E-mail :{" "}
            <a
              href={SITE.contact.emailHref}
              className="underline underline-offset-4"
            >
              {SITE.contact.email}
            </a>
          </p>
          <p className="mt-3 text-stone-warm">
            SIREN : {SITE.legal.siren}
            <br />
            SIRET : {SITE.legal.siret}
            <br />
            Immatriculation : {SITE.legal.rcs}
            <br />
            Code NAF : {SITE.legal.nafCode}
          </p>
        </section>

        <section className="border-t border-sand-line pt-6">
          <h2 className="font-display text-xl text-walnut">Hébergement</h2>
          <p className="mt-2 text-stone-warm">
            Vercel Inc. — 440 N Barranca Ave #4133, Covina, CA 91723,
            États-Unis.
          </p>
        </section>

        <section className="border-t border-sand-line pt-6">
          <h2 className="font-display text-xl text-walnut">
            Données personnelles
          </h2>
          <p className="mt-2 text-stone-warm">
            Ce site ne dépose aucun cookie de suivi publicitaire et ne collecte
            aucune donnée personnelle via formulaire. Les échanges réalisés par
            téléphone ou par e-mail servent uniquement à répondre à vos demandes
            de renseignements et de rendez-vous.
          </p>
        </section>
      </div>
    </div>
  );
}
