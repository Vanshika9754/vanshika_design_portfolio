import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import Magnetic from "./Magnetic";
import { EASE } from "./primitives";

const links = [
  { label: "Work", to: "/#work" },
  { label: "About", to: "/#about" },
  { label: "Experience", to: "/#experience" },
  { label: "Process", to: "/#process" },
  { label: "Contact", to: "/#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (to: string) => {
    setOpen(false);
    const hash = to.split("#")[1];
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8 md:px-12"
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "border-line/80 bg-ink-2/70 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link
            to="/"
            data-cursor="Home"
            className="font-display text-[0.95rem] font-semibold tracking-tight"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Vanshika Soner<span className="text-flame">.</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.to)}
                className="group relative text-[0.9rem] text-paper-dim transition-colors hover:text-paper"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-flame transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:block">
              <button
                onClick={() => go("/#contact")}
                data-cursor="Say hi"
                className="group flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-[0.85rem] font-medium text-ink transition-colors hover:bg-flame-hi"
              >
                Let&apos;s talk
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </Magnetic>
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`h-px w-5 bg-paper transition-all ${open ? "translate-y-[3px] rotate-45" : ""}`} />
                <span className={`h-px w-5 bg-paper transition-all ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-full flex-col justify-center gap-2 px-8">
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, ease: EASE }}
                  onClick={() => go(l.to)}
                  className="font-display text-left text-4xl font-medium"
                >
                  {l.label}
                </motion.button>
              ))}
              <button
                onClick={() => go("/#contact")}
                className="mt-8 w-fit rounded-full bg-flame px-6 py-3 font-medium text-ink"
              >
                Let&apos;s talk →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
