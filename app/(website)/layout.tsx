"use client";

import Footer from "@/components/footer";
import Header from "@/components/header";
import SiteCursor from "@/app/(website)/(components)/site-cursor";
import LenisGsapProvider from "@/provider/lenis-gsap-provider";
import { MotionConfig } from "framer-motion";
import React from "react";

// The page is visible from the first paint (no full-screen intro hiding it);
// the logo draws itself in the header corner instead.
function Layout({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user": framer animations drop movement for visitors
    // who turned on "reduce motion" in their system settings.
    <MotionConfig reducedMotion="user">
      <LenisGsapProvider>
        <SiteCursor />
        <div className="relative min-h-screen w-full bg-white">
          <Header />
          {children}
          <Footer />
        </div>
      </LenisGsapProvider>
    </MotionConfig>
  );
}

export default Layout;
