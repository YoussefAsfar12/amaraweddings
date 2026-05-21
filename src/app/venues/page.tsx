import { VenueCard } from "@/components/cards/venue-card";
import { Reveal } from "@/components/motion/reveal";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { venueCategories, venues } from "@/data/site";

export default function VenuesPage() {
  return (
    <>
      <section className="bg-ivory px-5 pb-18 pt-36 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <SectionHeader
            eyebrow="Lieux"
            title="Des lieux d’exception pour célébrer au Maroc"
            text="Nous aidons les couples à trouver le cadre juste: intime, spectaculaire, hôtelier, naturel ou totalement privé."
          />
        </Reveal>
      </section>

      <section className="bg-ivory px-5 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {venueCategories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-brown/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brown/65"
              >
                {category}
              </span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue, index) => (
              <Reveal key={venue.title} delay={index * 0.04}>
                <VenueCard {...venue} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            ["Sélection ciblée", "Nous filtrons les lieux selon capacité, style, accès, horaires, hébergement et contraintes techniques."],
            ["Visites & négociation", "Nous préparons les visites, comparons les offres et clarifions les conditions avant signature."],
            ["Production sur site", "Nous anticipons flux invités, cuisine, plan pluie, back office, éclairage, son et timing du jour J."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.06} className="rounded-lg border border-brown/10 bg-ivory p-7">
              <h2 className="font-serif text-2xl text-black">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-brown/70">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
