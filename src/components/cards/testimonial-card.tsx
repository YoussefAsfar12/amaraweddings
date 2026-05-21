import { Quote } from "lucide-react";

type TestimonialCardProps = {
  name: string;
  location: string;
  quote: string;
};

export function TestimonialCard({ name, location, quote }: TestimonialCardProps) {
  return (
    <figure className="h-full rounded-lg border border-brown/10 bg-white/80 p-7 shadow-[0_24px_70px_rgba(61,42,31,0.08)]">
      <Quote className="mb-6 size-7 text-gold" />
      <blockquote className="text-base leading-8 text-brown/75">“{quote}”</blockquote>
      <figcaption className="mt-7 border-t border-brown/10 pt-5">
        <p className="font-serif text-xl text-black">{name}</p>
        <p className="text-sm text-brown/55">{location}</p>
      </figcaption>
    </figure>
  );
}
