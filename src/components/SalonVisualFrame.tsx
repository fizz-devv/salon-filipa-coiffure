import Image from "next/image";
import { SITE } from "@/lib/site";

export function SalonVisualFrame() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-sand-line bg-oat shadow-[0_18px_48px_-24px_rgba(14,59,54,0.28)]">
        <Image
          src={SITE.media.heroImage}
          alt={SITE.media.heroAlt}
          fill
          priority
          sizes="(max-width: 1024px) 94vw, 520px"
          className="object-cover"
        />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-[28px] border border-clay/30" />
    </div>
  );
}
