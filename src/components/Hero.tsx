import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE, MaskText } from "./primitives";
import PORTRAIT from "@/imports/ChatGPT_Image_Aug_24__2026__12_56_24_PM.png";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden px-5 pt-28 sm:px-8 md:px-12">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 pb-16 md:min-h-[calc(100svh-7rem)] md:grid-cols-12">
        {/* headline block */}
        <motion.div style={{ y: textY }} className="md:col-span-7 md:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-1 w-2 rounded-full bg-flame">
              <span className="block 1-2 w-2 animate-ping rounded-full bg-flame" />
            </span>
            <span className="tag-label text-paper-dim">
              Available for select work · 2026
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.6rem,8vw,6rem)] font-semibold leading-[0.98]">
            <MaskText text="Designing digital" delay={0.35} />
            <MaskText text="products people" delay={0.45} />
            <span className="inline-flex flex-wrap items-baseline gap-x-4">
              <MaskText text="love to" as="span" delay={0.55} />
              <MaskText text="use." as="span" className="text-flame" delay={0.62} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
            className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-paper-dim md:text-[1.15rem]"
          >
            Senior UI/UX Designer turning complex product problems into simple,
            intuitive and scalable experiences — from first sketch to shipped
            system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 1 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
          >
            {["Product Design", "UX Strategy", "Design Systems", "Interaction"].map(
              (t) => (
                <span key={t} className="tag-label text-paper-faint">
                  {t}
                </span>
              )
            )}
          </motion.div>
        </motion.div>

        {/* portrait */}
        <div className="relative md:col-span-5">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ delay: 0.5, duration: 1.1, ease: EASE }}
            className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-surface"
            data-cursor="Vanshika"
          >
            <motion.img
              src={PORTRAIT}
              alt="Vanshika Soner, senior product designer, professional portrait"
              style={{ y: imgY, scale: imgScale }}
              className="h-full w-full object-cover object-[50%_20%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </motion.div>

          {/* floating metadata cards */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
            className="absolute -left-4 top-10 hidden rounded-2xl border border-line bg-ink-2/80 px-4 py-3 backdrop-blur-md sm:block"
          >
            <div className="font-display text-2xl font-semibold">3+</div>
            <div className="tag-label text-paper-faint">Years</div>
          </motion.div>
          {/*<motion.div*/}
          {/*  initial={{ opacity: 0, y: 20, scale: 0.9 }}*/}
          {/*  animate={{ opacity: 1, y: 0, scale: 1 }}*/}
          {/*  transition={{ delay: 1.35, duration: 0.8, ease: EASE }}*/}
          {/*  className="absolute -right-3 bottom-16 hidden rounded-2xl border border-line bg-ink-2/80 px-4 py-3 backdrop-blur-md sm:block"*/}
          {/*>*/}
          {/*  /!*<div className="font-display text-2xl font-semibold">40+</div>*!/*/}
          {/*  /!*<div className="tag-label text-paper-faint">Teams shipped</div>*!/*/}
          {/*</motion.div>*/}
        </div>
      </div>

      {/* scroll indicator */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="tag-label text-paper-faint">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-flame"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
