"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
      });

      const updateLenis = (time) => lenis.raf(time * 1000);
      const handleMenuChange = (event) => {
        if (event.detail?.open) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("site-menu-change", handleMenuChange);

      return () => {
        window.removeEventListener("site-menu-change", handleMenuChange);
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
