"use client";

import Footer from "@/components/footer";
import Header from "@/components/header";
import SiteCursor from "@/app/(website)/(components)/site-cursor";
import { cn } from "@/lib/utils";
import LenisGsapProvider from "@/provider/lenis-gsap-provider";
import { MotionConfig } from "framer-motion";
import React, { useEffect, useState, useSyncExternalStore } from "react";

const INTRO_SEEN_KEY = "intro-seen";

// The logo intro is skipped when it was already seen this visit, or when the
// visitor asked their system for reduced motion.
function readSkipIntro() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    // Storage can be blocked (private mode): play the intro.
    return false;
  }
}

const subscribe = () => () => {};

function Layout({ children }: { children: React.ReactNode }) {
  // Server render: false (intro). On the client React switches to the real
  // value right after hydration, before the visitor sees the intro.
  const skipIntro = useSyncExternalStore(subscribe, readSkipIntro, () => false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    if (skipIntro) return;
    // Logo intro: the name draws in the centre, then moves to the corner.
    const timer = setTimeout(() => {
      setIntroDone(true);
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Ignore: the intro will simply play again next time.
      }
    }, 1250);
    return () => clearTimeout(timer);
  }, [skipIntro]);

  // `shown` moves the logo to the corner, reveals the page and unlocks scroll.
  const shown = skipIntro || introDone;

  return (
    // reducedMotion="user": framer animations drop movement for visitors
    // who turned on "reduce motion" in their system settings.
    <MotionConfig reducedMotion="user">
      <LenisGsapProvider>
        <SiteCursor />
        <div
          className={cn(
            "relative min-h-screen w-full bg-white",
            !shown && "overflow-y-hidden h-dvh"
          )}
        >
          <Header transition={shown} instant={skipIntro && !introDone} />
          <div
            className={cn(
              "transition-opacity",
              skipIntro && !introDone ? "duration-0" : "duration-700",
              shown ? "opacity-100" : "opacity-0"
            )}
          >
            {children}
            <Footer />
          </div>
        </div>
      </LenisGsapProvider>
    </MotionConfig>
  );
}

export default Layout;
