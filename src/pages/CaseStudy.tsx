import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { getProject, getNext } from "../data/projects";
import { EASE, MaskText, Reveal } from "../components/primitives";
import Magnetic from "../components/Magnetic";
import NotFound from "./NotFound";

function CountUp({ value }: { value: string }) {
  // Animate leading number if present; otherwise just reveal the string.
  const match = value.match(/^([+-]?)(\d+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!match || !ref.current) return;
    const el = ref.current;
    const target = parseFloat(match[2]);
    const decimals = match[2].includes(".") ? 1 : 0;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent =
            match[1] + (eased * target).toFixed(decimals) + match[3];
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [match]);

  if (!match) return <span>{value}</span>;
  return <span ref={ref}>{match[1]}0{match[3]}</span>;
}

function Chapter({
  label,
  title,
  body,
}: {
  label: string;
  title: string;
  body: string;
}) {
  return (
    <div className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:py-20">
      <div className="md:col-span-4">
        <Reveal>
          <span className="tag-label text-flame">{label}</span>
        </Reveal>
      </div>
      <div className="md:col-span-8">
        <MaskText
          as="h2"
          text={title}
          className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.1]"
        />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-paper-dim">
            {body}
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroP, [0, 1], ["0%", "22%"]);
  const heroImgScale = useTransform(heroP, [0, 1], [1, 1.15]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <NotFound />;
  const next = getNext(slug);

  const meta = [
    ["Role", project.role],
    ["Timeline", project.timeline],
    ["Team", project.team],
    ["Platform", project.platform],
  ];

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* reading progress */}
      <motion.div
        style={{ scaleX: bar }}
        className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-flame"
      />

      <div className="px-5 pt-28 sm:px-8 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <Link
              to="/#work"
              data-cursor="Back"
              className="group inline-flex items-center gap-2 text-paper-dim transition-colors hover:text-paper"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
              All work
            </Link>
          </Reveal>

          <div className="mt-10 flex items-center gap-3">
            <span
              className="tag-label rounded-full px-3 py-1 text-ink"
              style={{ background: project.accent }}
            >
              {project.index}
            </span>
            <span className="tag-label text-paper-dim">{project.category}</span>
          </div>

          <MaskText
            as="h1"
            text={project.title}
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5rem)] font-semibold leading-[0.98]"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-[1.15rem] text-paper-dim">
              {project.summary}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
            {meta.map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.05}>
                <div className="tag-label text-paper-faint">{k}</div>
                <div className="mt-1.5 text-[0.95rem]">{v}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* hero image */}
      <div ref={heroRef} className="mt-12 overflow-hidden px-5 sm:px-8 md:px-12">
        <div className="mx-auto aspect-[16/9] max-w-[1400px] overflow-hidden rounded-[1.5rem] bg-surface">
          <motion.img
            src={project.cover}
            alt={`${project.client} — ${project.title}`}
            style={{ y: heroImgY, scale: heroImgScale }}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* chapters */}
      <div className="px-5 py-16 sm:px-8 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <Chapter label="The Challenge" title="The problem worth solving" body={project.challenge} />
          <Chapter label="The Insight" title="What the research revealed" body={project.insight} />
          <Chapter label="The Approach" title="How we designed the answer" body={project.approach} />

          {/* gallery */}
          <div className="grid gap-4 py-12 md:grid-cols-12">
            {project.gallery.map((g, i) => (
              <Reveal
                key={i}
                delay={i * 0.08}
                className={
                  g.ratio === "wide"
                    ? "md:col-span-12"
                    : g.ratio === "tall"
                    ? "md:col-span-6"
                    : "md:col-span-6"
                }
              >
                <figure className="overflow-hidden">
                  <div
                    className={`overflow-hidden rounded-[1.25rem] bg-surface ${
                      g.ratio === "wide" ? "aspect-[16/8]" : g.ratio === "tall" ? "aspect-[4/5]" : "aspect-[4/3]"
                    }`}
                  >
                    <motion.img
                      src={g.src}
                      alt={g.caption}
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.8, ease: EASE }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="tag-label mt-3 text-paper-faint">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Chapter label="Exploration" title="Divergence before conviction" body={project.exploration} />
          <Chapter label="Interface Evolution" title="From noise to clarity" body={project.evolution} />

          {/* interaction demo — an animated prototype-style moment */}
          <div className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:py-20">
            <div className="md:col-span-4">
              <Reveal>
                <span className="tag-label text-flame">Interaction</span>
              </Reveal>
            </div>
            <div className="md:col-span-8">
              <MaskText
                as="h2"
                text="The moment it comes alive"
                className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium"
              />
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-paper-dim">
                  {project.interaction}
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 p-6 md:p-10">
                  <div className="mx-auto max-w-sm">
                    {/* mock device screen with looping staggered content */}
                    <div className="rounded-[1.75rem] border border-line bg-ink p-3">
                      <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-line" />
                      <div className="space-y-3 p-2">
                        {[0, 1, 2, 3].map((k) => (
                          <motion.div
                            key={k}
                            initial={{ opacity: 0.2, y: 8 }}
                            animate={{ opacity: [0.2, 1, 1, 0.2], y: [8, 0, 0, 8] }}
                            transition={{
                              duration: 3.2,
                              repeat: Infinity,
                              delay: k * 0.35,
                              ease: EASE,
                            }}
                            className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3"
                          >
                            <div
                              className="h-9 w-9 flex-none rounded-lg"
                              style={{ background: k === 1 ? project.accent : "#26262b" }}
                            />
                            <div className="flex-1 space-y-1.5">
                              <div className="h-2 w-2/3 rounded-full bg-line" />
                              <div className="h-2 w-1/3 rounded-full bg-line/60" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="tag-label mt-6 text-center text-paper-faint">
                    Looping prototype · staggered content reveal
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* outcome */}
          <div className="border-t border-line py-14 md:py-20">
            <Reveal>
              <span className="tag-label text-flame">Outcome</span>
            </Reveal>
            <p className="mt-3 max-w-md text-[0.85rem] text-paper-faint">
              Illustrative placeholder metrics — replace with verified results.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {project.outcome.map((o, i) => (
                <Reveal key={o.label} delay={i * 0.1}>
                  <div className="border-t border-line pt-6">
                    <div className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none">
                      <CountUp value={o.value} />
                    </div>
                    <div className="mt-3 text-paper-dim">{o.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* next project */}
      <Link
        to={`/work/${next.slug}`}
        data-cursor="Next"
        className="group relative block overflow-hidden border-t border-line"
      >
        <div className="absolute inset-0">
          <img
            src={next.cover}
            alt=""
            className="h-full w-full object-cover opacity-20 transition-all duration-700 group-hover:scale-105 group-hover:opacity-30"
          />
          <div className="absolute inset-0 bg-ink/70" />
        </div>
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-5 py-24 text-center sm:px-8 md:py-36">
          <span className="tag-label text-paper-dim">Next project</span>
          <h2 className="mt-4 font-display text-[clamp(2rem,6vw,4.5rem)] font-semibold transition-transform duration-500 group-hover:translate-x-2">
            {next.title}
          </h2>
          <Magnetic>
            <span className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full border border-line text-xl transition-colors group-hover:border-flame group-hover:text-flame">
              →
            </span>
          </Magnetic>
        </div>
      </Link>
    </motion.article>
  );
}
