"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PRICES, waLink } from "@/lib/data";
import { ArrowIcon, WhatsAppIcon } from "./icons";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(".hero-img", { scale: 1.14 }, { scale: 1.02, duration: 2.6, ease: "power2.out" }, 0)
          .from(".glass", { y: 28, opacity: 0, duration: 0.9 }, 0.15)
          .from(".split-line > span", { yPercent: 105, duration: 0.9, stagger: 0.08 }, 0.35)
          .from(".hero-fade", { y: 14, opacity: 0, duration: 0.6, stagger: 0.07 }, 0.6);
        // A very slow breathing zoom on the photo, inside the hero only.
        gsap.to(".hero-img", { scale: 1.08, duration: 14, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 2.6 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="frame relative flex flex-col !p-0 bg-teal-deep lg:flex-row lg:items-end" aria-label="Guan Yin Yoga Shala">
      <div className="hero-media">
      <img
        className="hero-img"
        src="/img/shala-1440.webp"
        srcSet="/img/shala-800.webp 800w, /img/shala-1440.webp 1440w, /img/shala-2400.webp 2400w"
        sizes="(max-width: 1023px) calc(44vh * 2.4), (min-aspect-ratio: 12/5) 100vw, calc((100vh - 76px) * 2.4)"
        width={2400}
        height={1000}
        alt="The open-air Guan Yin Yoga Shala with turquoise walls, carved wooden doors and the statue of Guan Yin"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      </div>

      <div className="relative z-[1] w-full px-[var(--gutter)] py-[var(--sy)] lg:pt-24">
        <div className="glass w-full max-w-[640px] rounded-[20px] p-[clamp(18px,2.2vw,32px)] text-white">
          <h1 className="text-[clamp(38px,4.4vw,66px)] font-light" translate="no">
            <span className="split-line"><span>Guan Yin</span></span>{" "}
            <span className="split-line"><span>Yoga Shala</span></span>
          </h1>
          <p className="hero-fade mt-3 max-w-[48ch] text-[clamp(15px,1.05vw,17px)] text-white/90">
            On the upper floor of Hotel Tugu Bali, cooled by the Canggu ocean breeze, beside the centuries-old statue of Guan Yin, Goddess of Compassion.
          </p>

          <ul className="hero-fade mt-5 grid gap-2 sm:grid-cols-3">
            {PRICES.map((p) => (
              <li key={p.label} className="flex items-baseline justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2.5 sm:block sm:py-3">
                <p className="text-[13px] text-white/80">{p.label}</p>
                <p className="text-right sm:mt-1 sm:text-left">
                  <span className="block text-[clamp(15px,1.15vw,19px)] font-semibold leading-tight tabular-nums">{p.price}</span>
                  <span className="block text-[13px] text-white/75">{p.note}</span>
                </p>
              </li>
            ))}
          </ul>

          <div className="hero-fade mt-5 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-brass">
              <WhatsAppIcon />
              Book on WhatsApp
            </a>
            <a href="#schedule" className="btn btn-ghost-light">
              This week’s classes
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
