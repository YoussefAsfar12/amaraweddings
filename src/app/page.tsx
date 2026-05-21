import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ServiceCard } from "@/components/cards/service-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { VenueCard } from "@/components/cards/venue-card";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionHeader } from "@/components/sections/section-header";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { ProcessSteps } from "@/components/sections/process-steps";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { services, stats, testimonials, venues, whyChooseUs } from "@/data/site";

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="bg-ivory px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src="/images/about/about-moroccan-detail.jpg"
                alt="Détails raffinés d’un mariage marocain"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 right-6 hidden max-w-xs rounded-lg border border-gold/25 bg-white p-6 shadow-2xl sm:block">
              <p className="font-serif text-3xl text-black">Élégance, calme et précision.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="space-y-7">
            <SectionHeader
              align="left"
              eyebrow="Maison Amara"
              title="Une maison créative pour les mariages d’exception au Maroc"
              text="Maison Amara Weddings imagine des célébrations élégantes où la richesse culturelle marocaine rencontre une direction artistique contemporaine, douce et parfaitement maîtrisée."
            />
            <p className="text-base leading-8 text-brown/70">
              De la première visite de lieu jusqu’au dernier moment de la soirée, notre
              équipe accompagne les couples avec une méthode claire, un réseau premium
              et une attention sincère aux détails qui font la différence.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l border-gold/45 pl-4">
                  <p className="font-serif text-4xl text-black">{stat.value}</p>
                  <p className="text-sm text-brown/60">{stat.label}</p>
                </div>
              ))}
            </div>
            <Button asChild variant="outline">
              <Link href="/about">
                Découvrir la maison
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Services"
            title="Un accompagnement complet et discret"
            text="Organisation intégrale, coordination du jour J, design, lieux, prestataires et conciergerie invités."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="champagne">
              <Link href="/services">
                Voir tous les services
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-champagne/35 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Pourquoi nous choisir"
            title="Une expérience pensée pour être belle et légère"
            text="Nous sommes à la fois créatifs, organisés et profondément attentifs à l’hospitalité."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {whyChooseUs.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="rounded-lg border border-brown/10 bg-white/75 p-7 shadow-[0_24px_70px_rgba(61,42,31,0.07)]">
                <span className="font-serif text-5xl text-gold/55">0{index + 1}</span>
                <h3 className="mt-6 font-serif text-2xl text-black">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-brown/70">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Lieux"
            title="Des cadres marocains choisis avec exigence"
            text="Riads, palaces, villas, jardins, désert ou bord de mer: chaque lieu est sélectionné pour son âme et sa capacité à recevoir avec élégance."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {venues.slice(0, 3).map((venue, index) => (
              <Reveal key={venue.title} delay={index * 0.05}>
                <VenueCard {...venue} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Galerie"
            title="Ambiances, matières et moments choisis"
            text="Une galerie démo avec images remplaçables pour présenter l’univers Maison Amara."
          />
          <GalleryGrid limit={6} />
          <div className="text-center">
            <Button asChild variant="outline">
              <Link href="/gallery">
                Voir nos réalisations
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-champagne/35 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Témoignages"
            title="Des couples accompagnés avec douceur"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.05}>
                <TestimonialCard {...testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Process"
            title="Une méthode claire pour un mariage sans stress"
            text="Chaque étape est structurée, mais l’expérience reste fluide, humaine et agréable."
          />
          <ProcessSteps />
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            align="left"
            eyebrow="FAQ"
            title="Les premières questions avant de planifier"
            text="Une vision claire dès le départ aide à construire une célébration élégante, réaliste et sans stress."
          />
          <FAQAccordion />
        </div>
      </section>

      <CTASection />
    </>
  );
}
