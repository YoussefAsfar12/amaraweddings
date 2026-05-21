import { Reveal } from "@/components/motion/reveal";
import { CTASection } from "@/components/sections/cta-section";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { SectionHeader } from "@/components/sections/section-header";
import { galleryCategories } from "@/data/site";

export default function GalleryPage() {
  return (
    <>
      <section className="bg-ivory px-5 pb-16 pt-36 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Galerie"
            title="Une collection d’ambiances pour inspirer votre mariage"
            text="Images de démonstration faciles à remplacer par les vraies réalisations d’un wedding planner."
          />
        </Reveal>
      </section>

      <section className="bg-ivory px-5 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-wrap justify-center gap-3">
            {galleryCategories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-brown/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brown/65"
              >
                {category}
              </span>
            ))}
          </div>
          <GalleryGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
