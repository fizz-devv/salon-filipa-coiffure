import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function MobileActionBar() {
  return (
    <div
      role="navigation"
      aria-label="Actions rapides"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-sand-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-sand-line">
        <a
          href={SITE.contact.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-medium text-sage-dark transition-colors active:bg-sage-soft"
        >
          <Phone className="h-4.5 w-4.5 text-sage" aria-hidden="true" />
          <span>Appeler</span>
        </a>

        <a
          href={SITE.maps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-medium text-walnut transition-colors active:bg-oat"
        >
          <MapPin className="h-4.5 w-4.5 text-clay" aria-hidden="true" />
          <span>Y aller</span>
        </a>

        <a
          href={SITE.contact.emailHref}
          className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-medium text-walnut transition-colors active:bg-oat"
        >
          <Mail className="h-4.5 w-4.5 text-sage" aria-hidden="true" />
          <span>RDV / Contact</span>
        </a>
      </div>
    </div>
  );
}
