"use client";

import { useEffect } from "react";
import ToastContainer from "@/components/ui/ToastContainer";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function ClientProviders({ children }) {
  useEffect(() => {
    let lenisInstance;
    let rafId;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      import("lenis").then(({ default: Lenis }) => {
        lenisInstance = new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        function raf(time) {
          lenisInstance?.raf(time);
          rafId = requestAnimationFrame(raf);
        }
        rafId = requestAnimationFrame(raf);
      });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      {children}
      <ToastContainer />
    </>
  );
}
