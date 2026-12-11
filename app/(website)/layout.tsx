"use client";

import Footer from "@/components/footer";
import Header from "@/components/header";
import SiteCursor from "@/app/(website)/(components)/site-cursor";
import { cn } from "@/lib/utils";
import LenisGsapProvider from "@/provider/lenis-gsap-provider";
import React, { useEffect, useState } from "react";

function Layout({ children }: { children: React.ReactNode }) {
  const [transition, setTransition] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Logo intro: the name draws in the centre, then moves to the corner.
    const timer = setTimeout(() => {
      setTransition(true);
      // Unlock scrolling as soon as the content is visible.
      setIsLoaded(true);
    }, 1250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LenisGsapProvider>
      <SiteCursor />
      <div
        className={cn(
          "relative min-h-screen w-full bg-white",
          !isLoaded && "overflow-y-hidden h-dvh"
        )}
      >
        <Header transition={transition} />
        <div
          className={cn(
            "transition-opacity duration-700",
            transition ? "opacity-100" : "opacity-0"
          )}
        >
          {children}
          <Footer />
        </div>
      </div>
    </LenisGsapProvider>
  );
}

export default Layout;
