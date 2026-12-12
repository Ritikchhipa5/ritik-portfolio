"use client";

import { PropsWithChildren, useEffect } from "react";
import Lenis from "lenis";
// import "lenis/dist/lenis.css";

// Module-level ref so any client component can stop/start Lenis
let _lenis: Lenis | null = null;
export const getLenis = () => _lenis;

// GSAP was only used here to drive Lenis's frame loop (nothing uses
// ScrollTrigger), so Lenis runs its own loop and GSAP stays out of the bundle.
export default function LenisGsapProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    // Visitors who asked for reduced motion keep the browser's normal scroll.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ smoothWheel: true, autoRaf: true });
    _lenis = lenis;

    return () => {
      lenis.destroy();
      _lenis = null;
    };
  }, []);

  return <>{children}</>;
}
