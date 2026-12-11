"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import CustomButton from "@/components/custom-btn";

// Each line ends on one word set in the serif italic, like the hero.
const STATEMENTS: [string, string][] = [
  ["Ideas, shipped", "fast."],
  ["MVPs in", "weeks."],
  ["Design that", "converts."],
  ["Code that", "scales."],
  ["A team you can", "trust."],
  ["Your product,", "launched."],
];

// A tall section with a card pinned to the screen: scrolling through it
// steps through the statements one at a time.
export default function StatementBand() {
  const ref = useRef<HTMLElement>(null);
  // `target` follows the scroll position; `index` (what is shown) walks
  // towards it one line at a time, so a fast or smooth-scrolled flick still
  // shows every line in order instead of skipping or stacking them.
  const [target, setTarget] = useState(0);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(
      STATEMENTS.length - 1,
      Math.max(0, Math.floor(v * STATEMENTS.length))
    );
    setTarget((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (index === target) return;
    const id = setTimeout(
      () => setIndex((i) => i + Math.sign(target - i)),
      // Long enough for one line to fade out before the next comes in.
      380
    );
    return () => clearTimeout(id);
  }, [index, target]);

  return (
    <section
      ref={ref}
      aria-label="Why clients hire us"
      className="relative h-[320vh]"
    >
      <div className="sticky top-0 h-screen p-2 sm:p-3">
        <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-lime-200/80 bg-[#F4FFE6] px-6 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_20px_50px_rgba(0,0,0,0.06)] md:rounded-[2.5rem]">
          {/* Slowly drifting gradient */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,#F7FFEE_0%,#DDF8B5_25%,#F4FFE6_50%,#C9F07F_75%,#F7FFEE_100%)] bg-[length:300%_300%]"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
            transition={{ duration: 16, ease: "linear", repeat: Infinity }}
          />
          {/* Soft white light that wanders behind the text */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-[110px]"
            animate={{ x: ["-20%", "20%", "-20%"], y: ["-10%", "15%", "-10%"] }}
            transition={{ duration: 14, ease: "easeInOut", repeat: Infinity }}
          />
          {/* Faint grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#111827_1px,transparent_1px),linear-gradient(90deg,#111827_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          />

          {/* Top: counter */}
          <div className="absolute top-10 flex flex-col items-center gap-4 md:top-14">
            <div className="flex items-center gap-3 font-dm-sans text-xs tabular-nums tracking-[0.2em] text-gray-600">
              <span className="text-gray-900">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative h-px w-16 bg-gray-900/15">
                <span
                  className="absolute inset-y-0 left-0 bg-gray-900 transition-[width] duration-500"
                  style={{ width: `${((index + 1) / STATEMENTS.length) * 100}%` }}
                />
              </span>
              <span>{String(STATEMENTS.length).padStart(2, "0")}</span>
            </div>
          </div>

          <p className="sr-only">
            {STATEMENTS.map(([l, a]) => `${l} ${a}`).join(". ")}
          </p>

          <div
            aria-hidden
            className="relative flex h-[1.3em] w-full max-w-5xl items-center justify-center text-[clamp(1.9rem,7vw,6rem)]"
          >
            {/* All lines stay mounted and cross-fade, so fast scrolling
                can never leave two of them on screen. */}
            {STATEMENTS.map(([lead, accent], i) => (
              <motion.p
                key={lead}
                initial={false}
                animate={
                  i === index
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: i < index ? -24 : 24, filter: "blur(8px)" }
                }
                transition={{
                  duration: i === index ? 0.45 : 0.2,
                  delay: i === index ? 0.15 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-0 whitespace-nowrap text-center font-dm-sans font-light leading-none tracking-tight text-gray-900"
              >
                {lead}{" "}
                <em className="bg-gradient-to-r from-emerald-800 to-lime-600 bg-clip-text pe-[0.08em] font-newsreader text-[1.1em] font-light italic text-transparent">
                  {accent}
                </em>
              </motion.p>
            ))}
          </div>

          <Link href="/contact" className="absolute bottom-[12%]">
            <CustomButton label="Let's work together" />
          </Link>
        </div>
      </div>
    </section>
  );
}
