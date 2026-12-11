"use client";

import { useState } from "react";
import { waLink } from "@/lib/data";
import { ArrowIcon, WhatsAppIcon } from "./icons";

type Props = { name: string; text: string; img: string; pos: string };

/**
 * Photo on the front, details on the back.
 * Flips on hover (mouse), on keyboard focus, and on tap (touch) via the front button.
 */
export default function ClassCard({ name, text, img, pos }: Props) {
  const [flipped, setFlipped] = useState(false);

  return (
    <li className="flip" data-flipped={flipped || undefined} data-reveal>
      <div className="flip-inner">
        {/* Front: photo */}
        <button
          type="button"
          className="flip-face flip-front"
          aria-expanded={flipped}
          aria-label={`${name}: show details`}
          onClick={() => setFlipped(true)}
        >
          <img src={img} alt="" width={260} height={390} loading="lazy" decoding="async" style={{ objectPosition: pos }} />
          <span className="flip-label">
            <span>{name}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" />
          </span>
        </button>

        {/* Back: details */}
        <div className="flip-face flip-back">
          <h3 className="text-[clamp(17px,1.25vw,21px)] font-normal leading-tight">{name}</h3>
          <p className="text-[14px] leading-snug text-white/80">{text}</p>
          <div className="flex min-h-0 flex-1 items-center justify-center" aria-hidden="true">
            <img src="/img/logo-white-mark.webp" alt="" width={104} height={130} loading="lazy" className="h-full max-h-[110px] w-auto object-contain opacity-[0.16]" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <a
              href={waLink(`Hello, I would like to join a ${name} class.`)}
              target="_blank"
              rel="noopener"
              className="tap gap-2 text-[14px] font-semibold text-[var(--brass-light)] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-white/70 hover:text-white"
              aria-label={`${name}: back to photo`}
              onClick={() => setFlipped(false)}
            >
              <ArrowIcon className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
