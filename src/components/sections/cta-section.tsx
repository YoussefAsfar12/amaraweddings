import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { brand } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CTASection() {
  return (
    <section className="bg-brown px-5 py-20 text-ivory sm:px-6 lg:px-8">
      <Reveal className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Votre célébration commence ici
          </p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Parlons de votre mariage au Maroc.
          </h2>
          <p className="max-w-2xl text-base leading-8 text-ivory/70">
            Décrivez-nous votre vision, votre destination et vos premières envies. Nous
            vous répondrons avec une approche claire, élégante et personnalisée.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
          <Button asChild variant="champagne" size="lg">
            <Link href="/contact">
              Demander un devis
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-ivory/25 bg-ivory/5 text-ivory hover:bg-ivory hover:text-brown">
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
