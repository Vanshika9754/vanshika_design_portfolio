import { useState } from "react";
import { motion } from "motion/react";

const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Résumé", href: "#" },
];

export default function Footer() {
  const [time] = useState(() =>
    new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    })
  );

  return (
    <footer className="border-t border-line px-5 pb-10 pt-16 sm:px-8 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="font-display text-3xl font-semibold">
              Vanshika Soner<span className="text-flame">.</span>
            </div>
            <p className="mt-2 text-paper-dim">
              Senior Product Designer · Bengaluru, {time} IST
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                data-cursor="Open"
                whileHover={{ y: -3 }}
                className="group flex items-center gap-1 text-paper-dim transition-colors hover:text-paper"
              >
                {s.label}
                <span className="opacity-0 transition-opacity group-hover:opacity-100 text-flame">
                  ↗
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        {/* playful oversized wordmark that lifts on hover */}
        <div className="mt-16 overflow-hidden">
          <motion.div
            whileHover={{ y: -12, color: "#ff5b29" }}
            transition={{ duration: 0.5 }}
            className="cursor-default select-none font-display text-[clamp(3rem,17vw,13rem)] font-semibold leading-none text-surface"
          >
            Let&apos;s talk.
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[0.8rem] text-paper-faint">
          <span>© {new Date().getFullYear()} Vanshika Soner. All rights reserved.</span>
          <span className="tag-label">Designed &amp; built with intent</span>
        </div>
      </div>
    </footer>
  );
}
