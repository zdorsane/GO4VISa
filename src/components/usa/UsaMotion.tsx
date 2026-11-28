"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { useReducedMotion } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Heading whose words rise one after the other when it scrolls into view. */
export function SplitWords({ text, className = "", as = "h2" }: { text: string; className?: string; as?: "h2" | "p" }) {
  const reduce = useReducedMotion();
  const Tag = as === "p" ? motion.p : motion.h2;
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} transition={{ staggerChildren: 0.06 }}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: reduce ? { y: 0 } : { y: "110%", rotate: 4 },
              show: { y: 0, rotate: 0, transition: { duration: 0.75, ease: EASE } },
            }}
          >
            {word}
          </motion.span>
          {" "}
        </span>
      ))}
    </Tag>
  );
}

/** Dotted flight path drawn across the hero sky, with a plane flying along it. */
export function FlightPath() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[12%] -z-10 hidden h-[45%] md:block rtl:-scale-x-100">
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="h-full w-full">
        <motion.path
          d="M -20 260 C 220 60, 520 300, 760 110 S 1000 40, 1040 20"
          fill="none"
          stroke="rgba(245,179,1,0.55)"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.2, delay: 0.6, ease: "easeInOut" }}
        />
      </svg>
      <motion.span
        className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-midnight shadow-[0_0_24px_rgba(245,179,1,0.7)]"
        initial={{ left: "-2%", top: "86%", opacity: 0 }}
        animate={{
          left: ["-2%", "22%", "50%", "76%", "102%"],
          top: ["86%", "38%", "62%", "34%", "6%"],
          rotate: [-40, -8, 10, -22, -30],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{ duration: 9, delay: 1.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
      >
        <Icon name="plane" className="h-4.5 w-4.5" />
      </motion.span>
    </div>
  );
}
