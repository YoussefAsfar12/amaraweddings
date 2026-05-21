import { processSteps } from "@/data/site";
import { Reveal } from "@/components/motion/reveal";

export function ProcessSteps() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {processSteps.map((item, index) => (
        <Reveal
          key={item.step}
          delay={index * 0.06}
          className="relative rounded-lg border border-brown/10 bg-white/75 p-6 shadow-[0_24px_70px_rgba(61,42,31,0.07)]"
        >
          <span className="font-serif text-5xl text-gold/55">{item.step}</span>
          <h3 className="mt-6 font-serif text-2xl text-black">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-brown/70">{item.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
