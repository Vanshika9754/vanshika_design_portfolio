import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, MaskText, Reveal } from "./primitives";

const steps = [
  { n: "01", title: "Understand", act: "Stakeholder + user context", del: "Problem framing" },
  { n: "02", title: "Research", act: "data, audits", del: "Insight synthesis" },
  { n: "03", title: "Define", act: "Job stories, IA, scope", del: "Design brief" },
  { n: "04", title: "Explore", act: "Divergent concepts, sketches", del: "Direction options" },
  { n: "05", title: "Prototype", act: "Interactive, testable flows", del: "High-fidelity proto" },
  { n: "06", title: "Validate", act: "Usability + measurement", del: "Evidence to iterate" },
  { n: "07", title: "Ship", act: "Dev hand-off, QA, launch", del: "Live experience" },
];

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="border-y border-line bg-ink-2 px-5 py-12 sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 max-w-4xl">
          <Reveal>
            <span className="tag-label text-flame">How I work</span>
          </Reveal>
          <MaskText
            as="h2"
            text="A framework, not a formula."
            className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold"
          />
          <Reveal delay={0.1}>
            <p className="mt-5 text-[1.05rem] text-paper-dim">
              Every product is different, but the way I move through ambiguity
              stays consistent. Hover a step to see the thinking behind it.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="divide-y divide-line border-y border-line">
            {steps.map((s, i) => (
              <button
                key={s.n}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-center justify-between py-3 text-left"
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`tag-label transition-colors ${
                      active === i ? "text-flame" : "text-paper-faint"
                    }`}
                  >
                    {s.n}
                  </span>
                  <span
                    className={`font-display text-[clamp(1.0rem,3.0vw,2.0rem)] font-medium transition-all duration-300 ${
                      active === i ? "text-paper" : "text-paper-faint group-hover:text-paper-dim"
                    }`}
                    style={{ transform: active === i ? "translateX(10px)" : "none" }}
                  >
                    {s.title}
                  </span>
                </div>
                <span
                  className={`text-xl transition-all duration-300 ${
                    active === i ? "translate-x-0 text-flame opacity-100" : "-translate-x-2 opacity-0"
                  }`}
                >
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="relative min-h-[120px] rounded-[1.5rem] border border-line bg-ink p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <div className="font-display text-7xl font-semibold text-line">
                  {steps[active].n}
                </div>
                <h3 className="mt-4 font-display text-3xl font-medium">
                  {steps[active].title}
                </h3>
                <div className="mt-8 space-y-4">
                  <div>
                    <div className="tag-label text-paper-faint">Activity</div>
                    <div className="mt-1 text-paper-dim">{steps[active].act}</div>
                  </div>
                  <div>
                    <div className="tag-label text-paper-faint">Deliverable</div>
                    <div className="mt-1 text-paper-dim">{steps[active].del}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
