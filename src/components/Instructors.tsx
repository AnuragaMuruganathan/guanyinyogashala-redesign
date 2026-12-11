import { TEACHERS, waLink } from "@/lib/data";
import Kinetic from "./Kinetic";
import { WhatsAppIcon } from "./icons";

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {TEACHERS.map((t) => (
        <li key={t.name} className="teacher">
          <img src={t.img} alt={hidden ? "" : `${t.name}, yoga instructor`} width={260} height={390} loading="lazy" decoding="async" className="teacher-img" />
          <p className="mt-2 text-[16px] font-semibold text-teal-deep">{t.name}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Instructors() {
  return (
    <section id="instructors" className="frame bg-sand">
      <div className="wrap flex h-full flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2" data-reveal>
          <Kinetic text="Yoga Instructors" className="h2" />
          <p className="lead">Ten teachers guide every class in the shala.</p>
        </div>

        <div className="marquee [--card-h:clamp(240px,43svh,390px)]" data-reveal tabIndex={0} role="region" aria-label="Yoga instructors, moving gallery. Hover or focus to pause.">
          <Track />
          <Track hidden />
        </div>

        <div className="grid min-h-[120px] flex-1 gap-[var(--gap)] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" data-reveal>
          <blockquote className="relative m-0 flex items-center overflow-clip rounded-[var(--radius)] bg-teal px-[clamp(20px,2.4vw,40px)] py-5 text-white">
            <img src="/img/logo-white-mark.webp" alt="" width={104} height={130} className="pointer-events-none absolute -right-4 top-1/2 w-[150px] -translate-y-1/2 opacity-[0.12]" />
            <p className="relative max-w-[44ch] text-[clamp(17px,1.5vw,23px)] font-light leading-snug">
              Practise at your own pace, surrounded by the ancient architecture of the original Kang Xi period temple from 1706.
            </p>
          </blockquote>
          <div className="flex flex-col justify-center gap-3 rounded-[var(--radius)] border border-[var(--line)] bg-ivory px-[clamp(20px,2vw,32px)] py-5">
            <h3 className="text-[clamp(22px,1.9vw,30px)] text-teal-deep">Private class</h3>
            <p className="text-[15px] text-[var(--muted)]">
              One to one with the instructor of your choice, <span className="font-semibold text-teal-deep">IDR 750.000</span> per person.
            </p>
            <a href={waLink("Hello, I would like to book a private class.")} target="_blank" rel="noopener" className="btn btn-ghost self-start">
              <WhatsAppIcon />
              Book a private class
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
