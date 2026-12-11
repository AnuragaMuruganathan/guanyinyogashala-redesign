"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveals for anything marked [data-reveal].
 * Elements only fade/rise inside their own box (transform + opacity),
 * play once, and never pin or change layout.
 */
export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: { amount: 0.25 }, overwrite: true, clearProps: "transform" },
          ),
      });

      // Section headings: words rise from a clipped line.
      gsap.utils.toArray<HTMLElement>("[data-kinetic]").forEach((el) => {
        const words = el.querySelectorAll(".split-line > span");
        gsap.from(words, {
          yPercent: 105,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
