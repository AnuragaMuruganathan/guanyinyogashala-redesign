"use client";

import { useEffect, useState } from "react";
import { EMAIL, NAV, SOCIAL, waLink } from "@/lib/data";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./icons";

const SOCIAL_ICONS = { Instagram: InstagramIcon, Facebook: FacebookIcon, YouTube: YouTubeIcon } as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the section that fills the screen.
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    // Wait one frame so the mobile drawer is gone before scrolling.
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  };

  return (
    <header className="site-header">
      <div className="inner">
        <a href="#home" onClick={(e) => go(e, "#home")} className="flex min-h-11 items-center gap-3 shrink-0" aria-label="Guan Yin Yoga Shala, back to top" translate="no">
          <img src="/img/logo-teal-mark.webp" alt="" width={104} height={130} className="h-[40px] w-auto lg:h-[48px]" />
          <img src="/img/logo-teal-word.webp" alt="Guan Yin Yoga Shala" width={252} height={54} className="h-[28px] w-auto lg:h-[33px]" />
        </a>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-[clamp(18px,2.2vw,36px)]">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} className="nav-link" aria-current={active === n.href.slice(1) ? "true" : undefined}>
              {n.label}
            </a>
          ))}
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-teal">
            <WhatsAppIcon />
            Book a class
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden relative z-[60] grid h-11 w-11 place-items-center rounded-full text-teal-deep"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-[14px] w-6">
            <span className={`absolute left-0 top-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[6px] h-[1.5px] w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[12px] h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto overscroll-contain bg-ivory transition-[opacity,visibility] duration-300 ${open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"}`}
      >
        <nav aria-label="Mobile" className="flex h-full flex-col gap-1 px-[var(--gutter)] py-6">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} className="border-b border-[var(--line)] py-4 text-[22px] font-light text-teal-deep">
              {n.label}
            </a>
          ))}
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-teal mt-6 self-start">
            <WhatsAppIcon />
            Book a class
          </a>
          <div className="mt-auto grid gap-3 border-t border-[var(--line)] pt-5 text-[15px] text-[var(--muted)]">
            <p>Hotel Tugu Bali, Jl. Pantai Batu Bolong, Canggu Beach, Bali</p>
            <p>
              <a href="tel:+6281337020904" className="tap text-teal-deep">+62 813 3702 0904</a>
              <span aria-hidden="true">, </span>
              <a href={`mailto:${EMAIL}`} className="tap text-teal-deep">{EMAIL}</a>
            </p>
            <ul className="flex gap-2">
              {SOCIAL.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-teal-deep">
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
