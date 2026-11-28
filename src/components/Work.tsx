import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { projects, type Project } from "../data/projects";
import { EASE, MaskText, Reveal } from "./primitives";

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const wide = i % 3 === 0;

  return (
    <Reveal className={wide ? "md:col-span-12" : "md:col-span-6"}>
      <Link
        ref={ref}
        to={`/work/${p.slug}`}
        data-cursor="View case"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="group block"
      >
        <div
          className={`relative overflow-hidden rounded-[1.25rem] bg-surface ${
            wide ? "aspect-[16/8]" : p.tall ? "aspect-[4/5]" : "aspect-[4/3]"
          }`}
        >
          <motion.img
            src={p.cover}
            alt={`${p.client} — ${p.title}`}
            style={{ y: imgY }}
            className="h-[116%] w-full object-cover transition-[filter] duration-700 group-hover:brightness-90"
            animate={{ scale: hover ? 1.06 : 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

          <div className="absolute left-5 top-5 flex items-center gap-3">
            <span
              className="tag-label rounded-full px-3 py-1 text-ink"
              style={{ background: p.accent }}
            >
              {p.index}
            </span>
            <span className="tag-label text-paper/80">{p.category}</span>
          </div>

          {/* reveal metadata on hover */}
          {/*<motion.div*/}
          {/*  initial={false}*/}
          {/*  animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 12 }}*/}
          {/*  transition={{ duration: 0.4, ease: EASE }}*/}
          {/*  className="absolute bottom-5 right-5 hidden gap-6 rounded-xl border border-paper/15 bg-ink/50 px-4 py-2 backdrop-blur-md md:flex"*/}
          {/*>*/}
          {/*  {[["Role", p.role], ["Platform", p.platform], ["Year", p.year]].map(*/}
          {/*    ([k, v]) => (*/}
          {/*      <div key={k}>*/}
          {/*        <div className="tag-label text-[0.55rem] text-paper-faint">{k}</div>*/}
          {/*        <div className="text-[0.8rem] text-paper">{v}</div>*/}
          {/*      </div>*/}
          {/*    )*/}
          {/*  )}*/}
          {/*</motion.div>*/}
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <div className="tag-label mb-1 text-paper-faint">{p.client}</div>
            <h3 className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-tight transition-transform duration-500 group-hover:translate-x-2">
              {p.title}
            </h3>
            <p className="mt-2 max-w-md text-[0.95rem] text-paper-dim">{p.summary}</p>
          </div>
          <motion.div
            animate={{ x: hover ? 6 : 0, y: hover ? -6 : 0 }}
            transition={{ ease: EASE }}
            className="mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line text-lg transition-colors group-hover:border-flame group-hover:text-flame"
          >
            ↗
          </motion.div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative px-5 py-12 sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <span className="tag-label text-flame">Selected work</span>
            </Reveal>
            <MaskText
              as="h2"
              text="Products, not portfolios."
              className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-[0.95rem] text-paper-dim">
              Eight case studies across consumer, fintech, AI and design systems.
              Each one a full product story.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
