"use client";

import { Menu, X, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Logo } from "@/components/logo";
import { useEffect, useRef, useState } from "react";

import { routes } from "@/lib/constant";
import { BRAND } from "@/lib/brand";
import { useRouter } from "next/navigation";
import { getLenis } from "@/provider/lenis-gsap-provider";
import { useHoverSound } from "@/hooks/use-hover-sound";

const NAV_NOTE_SCALE = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77];

export default function Header() {
  const { push } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const hideY = useMotionValue(0);
  const springY = useSpring(hideY, { stiffness: 300, damping: 30 });
  const playHoverTune = useHoverSound({
    volume: 0.08,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastScrollY.current && y > 100) {
        hideY.set(-90);
      } else if (y < lastScrollY.current) {
        hideY.set(0);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideY]);

  // Lock body scroll when menu is open
  useEffect(() => {
    const lenis = getLenis();
    if (menuOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <motion.header
      style={{ y: springY }}
      className="fixed inset-x-0 top-0 h-20 z-40 flex items-center justify-center"
    >
      <div className="relative max-w-7xl size-full">
        {/* The intro (components/intro-overlay.tsx) draws the name in the
            centre and lands it here. */}
        <div
          onClick={() => push("/")}
          className="intro-corner-logo absolute cursor-pointer z-30 left-5 top-8"
        >
          <Logo size="sm" initial={false} />
        </div>

        <div className="absolute top-7 right-5 z-50 flex items-center gap-x-4">
          <a
            href={BRAND.social.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-8 rounded-full border border-black bg-black px-4 font-dm-sans text-xs font-medium text-white shadow-sm hover:bg-white hover:text-black transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-500" />
            </span>
            Book a call
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(!menuOpen)}
            onMouseEnter={() => playHoverTune()}
            className="h-8 w-8 rounded-full bg-black/5 hover:bg-black/10 cursor-pointer transition-colors flex items-center justify-center"
          >
            <Menu size={14} />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-99"
              />

              {/* Right-side drawer */}
              <motion.div
                key="drawer"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 32 }}
                className="fixed top-0 right-0 h-full w-full sm:w-80 z-100 bg-white/50 backdrop-blur-2xl shadow-xl flex flex-col"
              >
                {/* Header row */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.06]">
                  <span className="font-newsreader italic text-lg font-light text-gray-500">
                    Menu
                  </span>
                  <button
                    onClick={() => setMenuOpen(false)}
                    onMouseEnter={() => playHoverTune()}
                    className="h-8 w-8 rounded-full bg-black hover:bg-neutral-800 flex items-center justify-center text-white transition-colors"
                  >
                    <X size={13} />
                  </button>
                </div>

                {/* Nav links */}
                <nav className="flex flex-col flex-1 px-4 py-6 gap-1 overflow-y-auto">
                  {routes.map((item, i) => (
                    <motion.button
                      key={item.link}
                      onClick={() => {
                        setMenuOpen(false);
                        push(item.link);
                      }}
                      onMouseEnter={() =>
                        playHoverTune(NAV_NOTE_SCALE[i % NAV_NOTE_SCALE.length])
                      }
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + i * 0.06,
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className="group flex items-center justify-between px-4 py-3 rounded-xl text-gray-800 hover:bg-black/5 transition-colors text-left w-full"
                    >
                      <span className="font-dm-sans text-base font-medium">
                        {item.label}
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-neutral-300  group-hover:text-neutral-700 group-hover:translate-x-1 transition-all duration-200"
                      />
                    </motion.button>
                  ))}
                </nav>

                {/* Footer */}
                <div className="px-6 py-5 border-t border-black/[0.06]">
                  <span className="flex items-center gap-2 text-gray-400 font-dm-sans text-xs">
                    <span className="inline-block w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                    Available for new projects
                  </span>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
