import { useState } from "react";
import { motion } from "motion/react";
import { MaskText, Reveal } from "./primitives";

const items = [
  { name: "Product Strategy", note: "Vision, roadmapping, prioritization" },
  { name: "UX Research", note: "Interviews, synthesis, usability" },
  { name: "Information Architecture", note: "Structure, flows, navigation" },
  { name: "Interaction Design", note: "Motion, states, micro-interactions" },
  { name: "Visual Design", note: "Type, color, composition, craft" },
  { name: "Design Systems", note: "Tokens, components, governance" },
  { name: "Prototyping", note: "Framer, Origami, Protopie, code" },
  { name: "Design Leadership", note: "Mentorship, critique, direction" },
];

export default function Skills() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section className="border-t border-line px-5 py-24 sm:px-8 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14">
          <Reveal>
            <span className="tag-label text-flame">Expertise</span>
          </Reveal>
          <MaskText
            as="h2"
            text="What I bring to a team."
            className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold"
          />
        </div>

        <div className="border-t border-line">
          {items.map((it, i) => (
            <Reveal key={it.name}>
              <div
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className="group relative flex items-center justify-between gap-6 border-b border-line py-6 md:py-7"
              >
                <div className="flex items-baseline gap-6">
                  <span className="tag-label text-paper-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <motion.span
                    animate={{ x: hover === i ? 16 : 0 }}
                    className="font-display text-[clamp(1.5rem,4vw,3rem)] font-medium"
                    style={{ color: hover === i ? "#f4f1ea" : "#a3a09a" }}
                  >
                    {it.name}
                  </motion.span>
                </div>
                <motion.span
                  animate={{ opacity: hover === i ? 1 : 0, x: hover === i ? 0 : 20 }}
                  className="hidden text-right text-[0.9rem] text-paper-dim md:block"
                >
                  {it.note}
                </motion.span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
