import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, Reveal } from "./primitives";

const quotes = [
  {
    quote:
      "Vanshika has the rare ability to zoom from product strategy down to a single pixel and make both feel inevitable. She raised the bar for the entire team.",
    person: "Priya Nair",
    role: "VP Product",
    company: "Swiggy",
  },
  {
    quote:
      "The design system she built didn't just look good — it changed how fast we could ship. Adoption was effortless because she designed it for us, not for herself.",
    person: "Marcus Feld",
    role: "Head of Engineering",
    company: "Meridian",
  },
  {
    quote:
      "He turns ambiguity into clarity. Every review left us with a sharper problem and a simpler solution. A genuine product thinker.",
    person: "Lena Osei",
    role: "Director of Design",
    company: "Vault",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const active = quotes[i];

  return (
    <section className="border-t border-line px-5 py-24 sm:px-8 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <span className="tag-label text-flame">What people say</span>
        </Reveal>

        <div className="relative mt-8 min-h-[280px] md:min-h-[240px]">
          <span className="pointer-events-none absolute -left-2 -top-10 font-display text-[10rem] leading-none text-line">
            &ldquo;
          </span>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="font-display text-[clamp(1.5rem,3.4vw,2.6rem)] font-medium leading-[1.2]">
                {active.quote}
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-flame" />
                <span className="text-paper">{active.person}</span>
                <span className="text-paper-dim">
                  {active.role}, {active.company}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex gap-3">
          {quotes.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className="h-1 rounded-full transition-all duration-500"
              style={{
                width: k === i ? 48 : 20,
                background: k === i ? "#ff5b29" : "#26262b",
              }}
              aria-label={`Testimonial ${k + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
