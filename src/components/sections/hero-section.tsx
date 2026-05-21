"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { brand, trustPoints } from "@/data/site";
import { Button } from "@/components/ui/button";
import { HeroReveal } from "@/components/motion/reveal";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black pt-20 text-ivory">
      <Image
        src="/images/hero/hero-moroccan-wedding.jpg"
        alt="Mariage de luxe au Maroc organisé par Maison Amara Weddings"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-72"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/48 to-black/18" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-8">
          <HeroReveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              {brand.tagline}
            </p>
            <h1 className="font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              Votre mariage de rêve, organisé avec élégance au Maroc
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.14}>
            <p className="max-w-2xl text-lg leading-8 text-ivory/78 sm:text-xl">
              De Marrakech à Casablanca, nous créons des mariages raffinés, fluides
              et inoubliables, sans stress pour vous.
            </p>
          </HeroReveal>
          <HeroReveal delay={0.24}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="champagne" size="lg">
                <Link href="/contact">
                  Demander un devis
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-ivory/35 bg-ivory/10 text-ivory hover:bg-ivory hover:text-brown"
              >
                <Link href="/gallery">Voir la galerie</Link>
              </Button>
            </div>
          </HeroReveal>
          <HeroReveal delay={0.32}>
            <div className="grid gap-3 pt-2 text-sm text-ivory/78 sm:grid-cols-3">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-gold" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}
