import { motion } from "motion/react";
import { Reveal } from "./primitives";

const clients = [
  "Ample ebusiness",
  "R2A Dynamics",
  "BJT Ke Tifin",
  "Kisaan Helpline",
    "Spareparts",
    "Wineshala",
    "Fixxit"
];

export default function Marquee() {
  return (
    <section className="border-y border-line py-10">
      <Reveal className="mb-6 px-5 sm:px-8 md:px-12">
        <span className="tag-label text-paper-faint">
          Trusted by teams building at scale
        </span>
      </Reveal>
      <div className="relative flex overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <motion.div
          className="flex flex-none gap-16 pr-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        >
          {[...clients, ...clients].map((c, i) => (
            <span
              key={i}
              className="font-display text-3xl font-medium text-paper-faint transition-colors hover:text-paper md:text-4xl"
            >
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
