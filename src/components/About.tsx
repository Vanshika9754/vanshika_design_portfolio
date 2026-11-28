import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE, MaskText, Reveal } from "./primitives";
import ABOUT_IMG from "@/imports/ChatGPT_Image_Aug_24__2026__12_56_24_PM.png";

const skills = [
  "UX Strategy",
  "Product Design",
  "Interaction Design",
  "Design Systems",
  "Visual Design",
  "Prototyping",
  "Research",
  "Design Leadership",
];

const tools = ["Figma", "Framer", "Origami", "Protopie", "Notion","Canva"];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);

  return (
    <section id="about" className="px-5 py-12 sm:px-8 md:px-12 md:py-12">
      <div ref={ref} className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="sticky top-28">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 1.1, ease: EASE }}
              className="relative overflow-hidden rounded-[1.5rem] bg-surface"
            >
              <motion.img
                src={ABOUT_IMG}
                alt="Vanshika Soner, senior product designer, professional portrait"
                style={{ y }}
                className="aspect-[4/5] h-[112%] w-full object-cover object-[50%_15%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            </motion.div>
            <Reveal className="mt-6 grid grid-cols-2 gap-4" delay={0.1}>
              <div className="rounded-xl border border-line p-4">
                <div className="font-display text-2xl font-semibold">Indore</div>
                <div className="tag-label mt-1 text-paper-faint">Based in IST</div>
              </div>
              <div className="rounded-xl border border-line p-4">
                <div className="font-display text-2xl font-semibold">Remote</div>
                <div className="tag-label mt-1 text-paper-faint">Worldwide</div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <Reveal>
            <span className="tag-label text-flame">About</span>
          </Reveal>
          <MaskText
            as="h2"
            text="I design products by connecting user needs, business goals and thoughtful interaction."
            className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.9rem)] font-medium leading-[1.1]"
          />

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-paper-dim">
              For nearly a decade I&apos;ve worked at the seams where research,
              strategy and craft meet — shipping consumer apps used by millions,
              building the systems teams design on, and mentoring designers into
              their own strong point of view.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-paper-dim">
              I believe good design is quiet. The best interaction is the one you
              never notice, because it simply did the thing you meant.
            </p>
          </Reveal>

          <div className="mt-12">
            <span className="tag-label text-paper-faint">Expertise</span>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {skills.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, ease: EASE }}
                  whileHover={{ backgroundColor: "#ff5b29", color: "#0a0a0b" }}
                  className="cursor-default rounded-full border border-line px-4 py-2 text-[0.85rem] text-paper-dim"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <span className="tag-label text-paper-faint">Tools</span>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {tools.map((t) => (
                <span key={t} className="font-display text-lg text-paper">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
