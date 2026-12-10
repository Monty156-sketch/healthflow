"use client";

// Motion for the public landing page. Text never fades from transparent (that
// would fail contrast checks mid-animation); it rises and sharpens instead.
// Everything stands still when the person asks for reduced motion.
import { motion, MotionConfig, useScroll, useSpring, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

export function LandingRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** A thin gold line across the top that fills as you read. */
export function ScrollLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="no-print fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-[var(--gold)]" style={{ scaleX }} />;
}

export function Reveal({ children, className, delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div className={className} initial={{ y, filter: "blur(6px)" }} whileInView={{ y: 0, filter: "blur(0px)" }} viewport={VIEW} transition={{ duration: 0.7, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, className, as = "div", stagger = 0.08 }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol"; stagger?: number }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={VIEW} variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}>
      {children}
    </Tag>
  );
}

export function RevealItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={{ hidden: { y: 26, filter: "blur(5px)" }, show: { y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } } }}>
      {children}
    </Tag>
  );
}

/** A card that lifts and tilts its glow toward the pointer's side. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} whileHover={{ y: -6 }} whileTap={{ scale: 0.99 }} transition={{ type: "spring", stiffness: 380, damping: 26 }}>
      {children}
    </motion.div>
  );
}

/** The line between the four steps draws itself when it comes into view. */
export function DrawLine({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`origin-left bg-[var(--gold)] ${className}`}
      initial={{ scaleX: reduce ? 1 : 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEW}
      transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
    />
  );
}

/** A tick that draws itself. */
export function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0" fill="none">
      <circle cx="10" cy="10" r="9" className="fill-[var(--accent-soft)]" />
      <motion.path d="M5.5 10.5l3 3 6-6.5" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={VIEW} transition={{ duration: 0.6, ease: EASE, delay: 0.2 }} />
    </svg>
  );
}

/** Slow floating light behind the hero. Decorative only. */
export function Glow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#148a83] opacity-30 blur-[110px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-1/3 h-[24rem] w-[24rem] rounded-full bg-[var(--gold)] opacity-[0.14] blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/** The hero's roster floats gently and settles under the pointer. */
export function Float({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Hero copy rises in line by line on load. */
export function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ y: 24, filter: "blur(6px)" }} animate={{ y: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}
