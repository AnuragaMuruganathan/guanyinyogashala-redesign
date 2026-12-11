"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DAYS, SCHEDULE, TIMES, waLink } from "@/lib/data";
import Kinetic from "./Kinetic";
import { WhatsAppIcon } from "./icons";

const noop = () => () => {};

export default function Schedule() {
  // Weekday is read on the client only (the server has no "today" for the visitor).
  const today = useSyncExternalStore(
    noop,
    () => new Date().getDay(),
    () => -1,
  );
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? Math.max(today, 0);
  const setDay = setPicked;

  return (
    <section id="schedule" className="frame bg-ivory">
      <div className="wrap grid h-full grid-cols-1 gap-[var(--gap)] lg:grid-rows-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(280px,320px)]">
        {/* Timetable */}
        <div className="flex min-h-0 min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2" data-reveal>
            <Kinetic text="Class Schedule" className="h2" />
            <p className="lead">6 to 12 December. Walk in, or book ahead on WhatsApp. Schedules may change.</p>
          </div>

          {/* Desktop board */}
          <div className="tt hidden flex-1 md:grid" role="table" aria-label="Weekly class schedule" data-reveal>
            <div role="row" className="contents">
              <div role="columnheader" className="tt-head text-left !pl-1">Time</div>
              {DAYS.map((d, i) => (
                <div role="columnheader" key={d} className={`tt-head ${i === today ? "today" : ""}`}>
                  {d}
                </div>
              ))}
            </div>
            {TIMES.map((t, r) => (
              <div role="row" key={t} className="contents">
                <div role="rowheader" className="tt-time">{t}</div>
                {SCHEDULE[r].map((s, c) =>
                  s ? (
                    <div role="cell" key={c} className={`tt-cell ${c === today ? "today" : ""}`}>
                      <span className="tt-name">{s.name}</span>
                      <span className="tt-meta">with {s.teacher}</span>
                      <span className="tt-meta">{s.mins} min</span>
                    </div>
                  ) : (
                    <div role="cell" key={c} className={`tt-cell empty ${c === today ? "today" : ""}`} aria-label="No class" />
                  ),
                )}
              </div>
            ))}
          </div>

          {/* Mobile: day switcher */}
          <div className="md:hidden">
            <div className="grid grid-cols-7 gap-1.5" role="group" aria-label="Choose a day">
              {DAYS.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={day === i}
                  aria-label={d}
                  onClick={() => setDay(i)}
                  className={`min-h-11 rounded-full border px-0 text-[14px] font-medium transition-colors ${day === i ? "border-teal bg-teal text-white" : "border-[var(--line)] text-teal-deep"}`}
                >
                  {d.slice(0, 3)}
                </button>
              ))}
            </div>
            <MotionConfig reducedMotion="user">
            <AnimatePresence mode="wait">
              <motion.ul
                key={day}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 grid gap-2"
              >
                {TIMES.map((t, r) => {
                  const s = SCHEDULE[r][day];
                  if (!s) return null;
                  return (
                    <li key={t} className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-white px-4 py-3">
                      <span className="w-[72px] shrink-0 text-[15px] font-semibold text-teal">{t}</span>
                      <span>
                        <span className="block text-[15px] font-semibold text-teal-deep">{s.name}</span>
                        <span className="block text-[14px] text-[var(--muted)]">
                          with {s.teacher}, {s.mins} min
                        </span>
                      </span>
                    </li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
            </MotionConfig>
          </div>
        </div>

        {/* Offer column */}
        <aside className="relative flex min-h-0 flex-col justify-between gap-4 overflow-clip rounded-[18px] bg-teal p-[clamp(20px,2vw,30px)] text-white" data-reveal>
          <div className="relative">
            <h3 className="text-[clamp(26px,2.2vw,34px)] font-light">Sacred Flow Package</h3>
            <p className="mt-3 text-[15px] text-white/85">Commit to calm and embrace balance with a ten-class bundle at Canggu’s most soulful seaside sanctuary.</p>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center" aria-hidden="true">
            <img src="/img/logo-white-mark.webp" alt="" width={104} height={130} className="pointer-events-none h-full max-h-[170px] w-auto object-contain opacity-[0.22]" />
          </div>
          <div className="relative">
            <p className="text-[clamp(30px,2.6vw,40px)] font-light leading-none">IDR 1.35M</p>
            <p className="mt-1 text-[14px] text-white/75">10 classes, any style on the board</p>
            <ul className="mt-5 grid gap-2 text-[15px]">
              <li className="flex justify-between border-t border-white/15 pt-2"><span className="text-white/80">Walk-in</span><span className="font-semibold">IDR 150.000</span></li>
              <li className="flex justify-between border-t border-white/15 pt-2"><span className="text-white/80">Private class</span><span className="font-semibold">IDR 750.000</span></li>
            </ul>
            <a href={waLink("Hello, I would like the Sacred Flow Package (10 classes).")} target="_blank" rel="noopener" className="btn btn-brass mt-5 w-full">
              <WhatsAppIcon />
              Reserve the package
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
