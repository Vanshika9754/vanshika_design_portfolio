import { useState } from "react";
import { motion } from "motion/react";
import { MaskText, Reveal } from "./primitives";

const swatches = [
  { name: "ink", hex: "#0A0A0B" },
  { name: "surface", hex: "#17171A" },
  { name: "paper", hex: "#F4F1EA" },
  { name: "flame", hex: "#FF5B29" },
  { name: "ember", hex: "#F2C14E" },
  { name: "line", hex: "#26262B" },
];

const scale = [
  { label: "Display", size: "72", cls: "text-5xl md:text-6xl" },
  { label: "H2", size: "44", cls: "text-3xl md:text-4xl" },
  { label: "Body", size: "18", cls: "text-lg" },
  { label: "Label", size: "12", cls: "tag-label" },
];

export default function DesignSystem() {
  const [toggle, setToggle] = useState(true);
  const [tab, setTab] = useState("Buttons");

  return (
    <section className="px-5 py-12 sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <span className="tag-label text-flame">System thinking</span>
            </Reveal>
            <MaskText
              as="h2"
              text="A living design language."
              className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-[0.95rem] text-paper-dim">
              Tokens, type and components — the same primitives that build this
              very page. A small, interactive playground.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          {/* color tokens */}
          <Reveal className="md:col-span-5">
            <div className="h-full rounded-[1.25rem] border border-line p-6">
              <div className="tag-label mb-5 text-paper-faint">Color tokens</div>
              <div className="grid grid-cols-3 gap-3">
                {swatches.map((s) => (
                  <motion.div
                    key={s.name}
                    whileHover={{ y: -4 }}
                    className="overflow-hidden rounded-xl border border-line"
                  >
                    <div className="h-16" style={{ background: s.hex }} />
                    <div className="p-2">
                      <div className="text-[0.8rem]">{s.name}</div>
                      <div className="tag-label text-[0.55rem] text-paper-faint">
                        {s.hex}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* type scale */}
          <Reveal className="md:col-span-7" delay={0.1}>
            <div className="h-full rounded-[1.25rem] border border-line p-6">
              <div className="tag-label mb-5 text-paper-faint">Type scale</div>
              <div className="space-y-4">
                {scale.map((t) => (
                  <div key={t.label} className="flex items-baseline gap-5 border-b border-line pb-4 last:border-0">
                    <span className="tag-label w-16 flex-none text-paper-faint">
                      {t.label}
                    </span>
                    <span className={`font-display truncate ${t.cls}`}>
                      Design with intent
                    </span>
                    <span className="ml-auto flex-none text-[0.8rem] text-paper-faint">
                      {t.size}px
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* component playground */}
          <Reveal className="md:col-span-12" delay={0.15}>
            <div className="rounded-[1.25rem] border border-line p-6 md:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="tag-label text-paper-faint">Components</div>
                <div className="flex gap-1 rounded-full border border-line p-1">
                  {["Buttons", "Inputs", "Cards"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`relative rounded-full px-4 py-1.5 text-[0.8rem] transition-colors ${
                        tab === t ? "text-ink" : "text-paper-dim"
                      }`}
                    >
                      {tab === t && (
                        <motion.span
                          layoutId="ds-tab"
                          className="absolute inset-0 rounded-full bg-paper"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{t}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-[120px]">
                {tab === "Buttons" && (
                  <div className="flex flex-wrap items-center gap-4">
                    <button className="rounded-full bg-flame px-6 py-3 font-medium text-ink transition-colors hover:bg-flame-hi">
                      Primary
                    </button>
                    <button className="rounded-full border border-line px-6 py-3 text-paper transition-colors hover:border-paper">
                      Secondary
                    </button>
                    <button className="rounded-full px-6 py-3 text-paper-dim transition-colors hover:text-paper">
                      Ghost
                    </button>
                    <button className="rounded-full border border-flame px-6 py-3 text-flame transition-colors hover:bg-flame hover:text-ink">
                      Outline
                    </button>
                  </div>
                )}
                {tab === "Inputs" && (
                  <div className="grid max-w-xl gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="tag-label text-paper-faint">Email</span>
                      <input
                        placeholder="you@studio.com"
                        className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-paper outline-none transition-colors placeholder:text-paper-faint focus:border-flame"
                      />
                    </label>
                    <div className="block">
                      <span className="tag-label text-paper-faint">Toggle</span>
                      <button
                        onClick={() => setToggle((t) => !t)}
                        className={`mt-2 flex h-12 w-20 items-center rounded-full p-1 transition-colors ${
                          toggle ? "bg-flame" : "bg-line"
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{ type: "spring", stiffness: 500, damping: 34 }}
                          className={`h-10 w-10 rounded-full bg-paper ${
                            toggle ? "ml-auto" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                )}
                {tab === "Cards" && (
                  <div className="grid gap-4 sm:grid-cols-3">
                    {["Overview", "Insights", "Actions"].map((c, i) => (
                      <motion.div
                        key={c}
                        whileHover={{ y: -6 }}
                        className="rounded-xl border border-line bg-surface p-5"
                      >
                        <div className="mb-8 h-8 w-8 rounded-lg" style={{ background: i === 1 ? "#ff5b29" : "#26262b" }} />
                        <div className="font-display text-lg font-medium">{c}</div>
                        <p className="mt-1 text-[0.85rem] text-paper-dim">
                          Reusable surface with consistent radius and spacing.
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
