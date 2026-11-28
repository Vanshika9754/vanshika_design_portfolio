import { motion } from "motion/react";
import Magnetic from "./Magnetic";
import { MaskText, Reveal } from "./primitives";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8 md:px-12 md:py-40">
      {/* soft radial ember behind headline */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1100px] text-center">
        {/* résumé nudge */}
        <Reveal>
          <div className="mx-auto mb-16 flex max-w-2xl flex-col items-center gap-5 rounded-[1.5rem] border border-line bg-ink-2/60 p-8 backdrop-blur-sm sm:flex-row sm:justify-between sm:text-left">
            <p className="font-display text-lg font-medium sm:text-xl">
              Want to know how I think, work and build?
            </p>
            <div className="flex flex-none gap-3">
              <a
                href="#"
                data-cursor="Open"
                className="rounded-full border border-line px-5 py-2.5 text-[0.85rem] transition-colors hover:border-paper"
              >
                View résumé
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <span className="tag-label text-flame">Let&apos;s build</span>
        </Reveal>
        <MaskText
          as="h2"
          text="Have a product worth designing?"
          className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[0.98]"
        />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-lg text-[1.1rem] text-paper-dim">
            Let&apos;s turn the next complex problem into a simple experience.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.4}>
              <a
                href="mailto:vanshusoner@gmail.com"
                data-cursor="Email"
                className="group flex items-center gap-3 rounded-full bg-flame px-8 py-4 text-[1rem] font-medium text-ink transition-colors hover:bg-flame-hi"
              >
                Start a conversation
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <motion.a
            href="mailto:vanshusoner@gmail.com"
            whileHover={{ color: "#ff5b29" }}
            className="mt-10 inline-block font-display text-[clamp(1.1rem,3vw,2rem)] text-paper-dim underline decoration-line underline-offset-8"
          >
            vanshusoner@gmail.com
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
