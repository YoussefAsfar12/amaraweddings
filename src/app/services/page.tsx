import Image from "next/image";

import { ServiceCard } from "@/components/cards/service-card";
import { Reveal } from "@/components/motion/reveal";
import { CTASection } from "@/components/sections/cta-section";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { ProcessSteps } from "@/components/sections/process-steps";
import { SectionHeader } from "@/components/sections/section-header";
import { services } from "@/data/site";

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-black px-5 pb-24 pt-40 text-ivory sm:px-6 lg:px-8">
        <Image
          src="/images/services/service-planning.jpg"
          alt="Organisation complète d’un mariage premium au Maroc"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <Reveal className="relative mx-auto max-w-4xl space-y-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Services
          </p>
          <h1 className="font-serif text-5xl leading-tight sm:text-6xl">
            Une organisation complète, esthétique et parfaitement maîtrisée
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-ivory/75">
            Nous réunissons planning, design, lieux, prestataires, invités et
            coordination dans une expérience claire et luxueuse.
          </p>
        </Reveal>
      </section>

      <section className="bg-ivory px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Prestations"
            title="Tous les services essentiels d’un wedding planner premium"
            text="Chaque service peut être intégré à une organisation complète ou étudié selon vos besoins spécifiques."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.035}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeader
            eyebrow="Méthode"
            title="Un accompagnement structuré, jamais rigide"
            text="Vous gardez une vision claire de l’avancement, tandis que notre équipe gère les détails avec précision."
          />
          <ProcessSteps />
        </div>
      </section>

      <section className="bg-champagne/35 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            align="left"
            eyebrow="FAQ"
            title="Questions fréquentes sur nos services"
            text="Des réponses simples avant de construire votre devis personnalisé."
          />
          <FAQAccordion />
        </div>
      </section>

      <CTASection />
    </>
  );
}
