import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { brand, navLinks, services } from "@/data/site";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-brown/10 bg-black text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full border border-gold/45 bg-ivory/10 font-serif text-lg text-gold">
              MA
            </span>
            <span>
              <span className="block font-serif text-2xl">{brand.name}</span>
              <span className="text-xs uppercase tracking-[0.24em] text-ivory/50">
                Luxury weddings Morocco
              </span>
            </span>
          </Link>
          <p className="max-w-sm text-sm leading-7 text-ivory/65">
            {brand.tagline}. Une maison créative pour les couples qui souhaitent un
            mariage élégant, personnel et parfaitement orchestré au Maroc.
          </p>
          <Button asChild variant="champagne">
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
        </div>

        <div>
          <h3 className="mb-5 font-serif text-xl">Liens rapides</h3>
          <ul className="space-y-3 text-sm text-ivory/65">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-gold" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-serif text-xl">Services</h3>
          <ul className="space-y-3 text-sm text-ivory/65">
            {services.slice(0, 6).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-serif text-xl">Contact</h3>
          <ul className="space-y-4 text-sm text-ivory/65">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 text-gold" />
              <span>{brand.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 text-gold" />
              <span>{brand.email}</span>
            </li>
            <li className="flex gap-3">
              <Camera className="mt-0.5 size-4 text-gold" />
              <span>{brand.instagram}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 text-gold" />
              <span>{brand.locations}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-5 py-6 text-center text-xs text-ivory/45">
        © {new Date().getFullYear()} {brand.name}. Site démo fictif pour présentation commerciale.
      </div>
    </footer>
  );
}
