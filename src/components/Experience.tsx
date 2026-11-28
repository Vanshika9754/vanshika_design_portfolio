import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskText, Reveal } from "./primitives";

const roles = [
  {
    span: "2024 — Present",
    title: "Product Designer",
    org: "Ample eBusiness",
    note: "Leading discovery & personalization across the consumer app.",
  },
  {
    span: "2023 — 2024",
    title: "UI UX Designer",
    org: "Hotbit Infosoft",
    note: "Built and scaled the design system used by 40+ teams.",
  },
  {
    span: "2023",
    title: "Product Designer Intern",
    org: "Yuvaarth Technocrats",
    note: "Owned the core fintech dashboard and onboarding.",
  }
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="px-5 py-24 sm:px-8 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16">
          <Reveal>
            <span className="tag-label text-flame">Experience</span>
          </Reveal>
          <MaskText
            as="h2"
            text="A decade of shipping."
            className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold"
          />
        </div>

        <div ref={ref} className="relative pl-8 md:pl-0">
          {/* rail */}
          <div className="absolute left-1 top-0 h-full w-px bg-line md:left-[22%]" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1 top-0 w-px bg-flame md:left-[22%]"
          />

          {roles.map((r, i) => (
            <Reveal key={i} delay={0.05 * i} className="relative py-8 md:py-10">
              <div className="grid gap-3 md:grid-cols-[22%_1fr] md:gap-8">
                <div className="tag-label text-paper-dim md:pr-8 md:text-right">
                  {r.span}
                </div>
                <div className="md:pl-10">
                  <div className="absolute left-[-1.35rem] top-9 h-3 w-3 rounded-full border-2 border-flame bg-ink md:left-[calc(22%-0.35rem)]" />
                  <h3 className="font-display text-2xl font-medium md:text-3xl">
                    {r.title}
                  </h3>
                  <div className="mt-1 text-flame">{r.org}</div>
                  <p className="mt-2 max-w-md text-[0.95rem] text-paper-dim">
                    {r.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
