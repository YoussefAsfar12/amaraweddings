import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";
import { brand } from "@/data/site";

export default function ContactPage() {
  return (
    <>
      <section className="bg-ivory px-5 pb-24 pt-36 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-8">
            <SectionHeader
              align="left"
              eyebrow="Contact"
              title="Demander un devis pour votre mariage"
              text="Remplissez le formulaire et votre message sera préparé automatiquement sur WhatsApp. Aucun backend, aucun stockage: un contact direct et simple."
            />
            <div className="rounded-lg border border-brown/10 bg-white p-7 shadow-[0_24px_70px_rgba(61,42,31,0.08)]">
              <ul className="space-y-5 text-sm text-brown/70">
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
              <Button asChild variant="champagne" className="mt-7 w-full">
                <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  Écrire directement
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="rounded-lg border border-brown/10 bg-white p-6 shadow-[0_24px_80px_rgba(61,42,31,0.10)] sm:p-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-champagne/35 px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            align="left"
            eyebrow="Avant de nous écrire"
            title="Quelques réponses utiles"
            text="Le devis exact dépend du lieu, du nombre d’invités, des services et du niveau de production souhaité."
          />
          <FAQAccordion />
        </div>
      </section>
    </>
  );
}
