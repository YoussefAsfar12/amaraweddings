import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, MapPin } from "lucide-react";

type VenueCardProps = {
  icon: LucideIcon;
  title: string;
  location: string;
  image: string;
  text: string;
};

export function VenueCard({ icon: Icon, title, location, image, text }: VenueCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-brown/10 bg-white shadow-[0_24px_70px_rgba(61,42,31,0.08)] transition duration-300 hover:-translate-y-1 hover:border-gold/35">
      <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex size-11 items-center justify-center rounded-full bg-ivory/90 text-brown shadow-lg backdrop-blur">
          <Icon className="size-5" />
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <h3 className="font-serif text-2xl text-black">{title}</h3>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <MapPin className="size-3.5" />
            {location}
          </p>
        </div>
        <p className="text-sm leading-7 text-brown/70">{text}</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brown transition hover:text-gold"
        >
          Recevoir une sélection
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
