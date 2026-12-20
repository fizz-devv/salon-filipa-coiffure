export type OpeningHourRow = {
  day: string;
  schemaDay: string;
  hours: string;
  closed?: boolean;
  byAppointment?: boolean;
  opens?: string;
  closes?: string;
};

export const SITE = {
  name: "Salon Filipa Coiffure",
  shortName: "Filipa",
  tagline: "Coiffure mixte · Couleurs naturelles",
  url: "https://salon-filipa-coiffure.vercel.app",
  locale: "fr_FR",
  address: {
    street: "18 Rue de l'École des Filles",
    postalCode: "29710",
    city: "Pouldreuzic",
    region: "Finistère",
    department: "29",
    country: "FR",
    full: "18 Rue de l'École des Filles, 29710 Pouldreuzic",
    geo: {
      latitude: 47.951843979,
      longitude: -4.362555945,
    },
  },
  contact: {
    phoneDisplay: "06 23 13 43 80",
    phoneHref: "tel:+33623134380",
    email: "penteado.filipa@gmail.com",
    emailHref: "mailto:penteado.filipa@gmail.com",
  },
  maps: {
    url: "https://www.google.com/maps/search/?api=1&query=Salon+Filipa+Coiffure+18+Rue+de+l%27%C3%89cole+des+Filles+29710+Pouldreuzic",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=18+Rue+de+l%27%C3%89cole+des+Filles+29710+Pouldreuzic",
  },
  rating: {
    value: 5,
    count: 27,
    label: "5/5",
    source: "Google",
  },
  hoursSummary: "Mar, jeu, ven 9h–19h · Mer 9h–12h · Sam 9h–14h",
  hoursConfirmed: true,
  openingHours: [
    { day: "Lundi", schemaDay: "Monday", hours: "Fermé", closed: true },
    {
      day: "Mardi",
      schemaDay: "Tuesday",
      hours: "09h00 – 19h00",
      opens: "09:00",
      closes: "19:00",
    },
    {
      day: "Mercredi",
      schemaDay: "Wednesday",
      hours: "09h00 – 12h00",
      opens: "09:00",
      closes: "12:00",
    },
    {
      day: "Jeudi",
      schemaDay: "Thursday",
      hours: "09h00 – 19h00",
      opens: "09:00",
      closes: "19:00",
    },
    {
      day: "Vendredi",
      schemaDay: "Friday",
      hours: "09h00 – 19h00",
      opens: "09:00",
      closes: "19:00",
    },
    {
      day: "Samedi",
      schemaDay: "Saturday",
      hours: "09h00 – 14h00",
      opens: "09:00",
      closes: "14:00",
    },
    {
      day: "Dimanche",
      schemaDay: "Sunday",
      hours: "Fermé · cérémonies sur RDV",
      byAppointment: true,
    },
  ] as OpeningHourRow[],
  social: {
    facebookUrl: null as string | null,
    instagramUrl: null as string | null,
  },
  legal: {
    entityName: "Salon Filipa Coiffure — Filipa Andreia Pinto Penteado",
    legalForm: "Entrepreneur individuel (Artisan)",
    owner: "Filipa Pinto Penteado",
    siren: "539 718 858",
    siret: "539 718 858 00035",
    rcs: "539 718 858 R.C.S. Quimper",
    nafCode: "96.02A — Coiffure",
  },
  media: {
    heroImage: "/images/salon-filipa-espace.jpg",
    heroAlt:
      "Intérieur lumineux du Salon Filipa Coiffure à Pouldreuzic avec mur vert profond, miroirs ronds en bois et fauteuil ocre",
    interiorImage: "/images/salon-filipa-interieur.jpg",
    interiorAlt:
      "Vue frontale des deux postes de coiffage, du bac de lavage et de l'espace d'attente du Salon Filipa Coiffure",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/ceremonies", label: "Cérémonies" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceItem = {
  label: string;
  tag?: string;
};

export type ServiceGroup = {
  index: string;
  title: string;
  description: string;
  items: readonly ServiceItem[];
};

export const SERVICES: readonly ServiceGroup[] = [
  {
    index: "01",
    title: "Femme",
    description:
      "Coupes, permanentes et coiffures de cérémonie réalisées selon vos envies.",
    items: [
      { label: "Coupe femme" },
      { label: "Permanente" },
      { label: "Coiffure de cérémonie", tag: "Dimanche sur RDV possible" },
    ],
  },
  {
    index: "02",
    title: "Homme & Enfant",
    description:
      "Coupes mixtes pour toute la famille, dans un salon lumineux et à taille humaine.",
    items: [
      { label: "Coupe homme" },
      { label: "Coupe enfant" },
    ],
  },
  {
    index: "03",
    title: "Couleurs naturelles & Produits",
    description:
      "Colorations naturelles choisies au salon, et vente de produits capillaires sur place.",
    items: [
      { label: "Couleur naturelle" },
      { label: "Vente de produits au salon", tag: "Disponible au salon" },
    ],
  },
];

export function buildJsonLd() {
  const openingHoursSpecification = SITE.openingHours
    .filter((row) => !row.closed && row.opens && row.closes)
    .map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${row.schemaDay}`,
      opens: row.opens,
      closes: row.closes,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SITE.name,
    alternateName: "Filipa Coiffure",
    url: SITE.url,
    image: `${SITE.url}${SITE.media.heroImage}`,
    telephone: "+33623134380",
    email: SITE.contact.email,
    hasMap: SITE.maps.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressRegion: "Bretagne",
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.address.geo.latitude,
      longitude: SITE.address.geo.longitude,
    },
    areaServed: {
      "@type": "City",
      name: SITE.address.city,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating.value,
      reviewCount: SITE.rating.count,
      bestRating: 5,
    },
    openingHoursSpecification,
  };
}
