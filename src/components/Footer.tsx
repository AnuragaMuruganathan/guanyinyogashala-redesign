"use client";

import { useEffect, useRef } from "react";
import { NAV, SOCIAL } from "@/lib/data";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./icons";

const ICONS = { Instagram: InstagramIcon, Facebook: FacebookIcon, YouTube: YouTubeIcon } as const;

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="bg-teal-deep px-[var(--gutter)] text-white">
      <div className="wrap flex flex-col gap-6 py-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <img src="/img/logo-white.webp" alt="Guan Yin Yoga Shala" width={252} height={197} loading="lazy" className="h-[68px] w-auto" />
          <span className="h-12 w-px bg-white/20" aria-hidden="true" />
          <img src="/img/tugu-ivory.webp" alt="Hotel Tugu Bali" width={248} height={128} loading="lazy" className="h-[64px] w-auto" />
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="tap text-[length:var(--nav-size)] font-medium text-white/85 transition-colors hover:text-[var(--brass-light)]">
              {n.label}
            </a>
          ))}
        </nav>

        <ul className="flex gap-2">
          {SOCIAL.map((s) => {
            const Icon = ICONS[s.label];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-[var(--brass-light)] hover:text-[var(--brass-light)]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="wrap border-t border-white/10 py-3 text-[13px] text-white/60">© 2026 Tugu Hotels &amp; Restaurants. All rights reserved.</p>
    </footer>
  );
}
