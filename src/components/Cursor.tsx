import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// A soft trailing dot that grows and labels itself over interactive targets.
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 32, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 350, damping: 32, mass: 0.6 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement)?.closest("[data-cursor]") as HTMLElement | null;
      if (t) {
        setActive(true);
        setLabel(t.dataset.cursor || "");
      } else {
        setActive(false);
        setLabel("");
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[70] flex items-center justify-center rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: active ? (label ? 84 : 44) : 12,
        height: active ? (label ? 84 : 44) : 12,
        backgroundColor: "#f4f1ea",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
    >
      {label && (
        <span className="tag-label text-[0.55rem] text-ink">{label}</span>
      )}
    </motion.div>
  );
}
