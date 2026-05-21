import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { values } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      <section className="bg-ivory px-5 pb-20 pt-36 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal className="space-y-7">
            <SectionHeader
              align="left"
              eyebrow="À propos"
              title="Maison Amara Weddings, l’art d’orchestrer des mariages marocains avec grâce"
              text="Maison Amara est une marque fictive premium créée comme démonstration pour les wedding planners au Maroc. Son univers met en scène une approche haut de gamme, émotionnelle et profondément organisée."
            />
            <p className="text-base leading-8 text-brown/70">
              Notre histoire s’inspire des maisons d’hospitalité marocaines: le sens
              de l’accueil, la beauté du détail, la générosité des tables et le calme
              d’une équipe qui anticipe tout sans jamais voler la lumière aux mariés.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/about/about-founder.jpg"
              alt="Portrait éditorial pour Maison Amara Weddings"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <Reveal className="rounded-lg border border-brown/10 bg-champagne/35 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Mot de la fondatrice
            </p>
            <p className="mt-5 font-serif text-3xl leading-tight text-black">
              “Un mariage réussi ne se ressent pas comme une production. Il se vit
              comme une évidence, portée par des détails parfaitement préparés.”
            </p>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-base leading-8 text-brown/70">
            <h2 className="font-serif text-4xl text-black">Notre mission</h2>
            <p>
              Créer des mariages sur mesure au Maroc où chaque choix sert l’émotion:
              le lieu, la lumière, la table, la musique, le parcours invité et la
              fluidité du jour J.
            </p>
            <p>
              Notre différence réside dans l’équilibre entre direction artistique et
              excellence opérationnelle. Nous parlons esthétique, budget, timings,
              transport, hébergement, météo et expérience famille avec la même
              précision.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Valeurs"
            title="Une signature luxury Moroccan wedding"
            text="Une élégance marocaine contemporaine, sans surcharge, avec la chaleur humaine comme fil conducteur."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.06} className="rounded-lg border border-brown/10 bg-white p-7 shadow-[0_24px_70px_rgba(61,42,31,0.07)]">
                <value.icon className="size-7 text-gold" />
                <h3 className="mt-6 font-serif text-2xl text-black">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brown/70">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
