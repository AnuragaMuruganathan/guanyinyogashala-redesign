import { CLASSES, waLink } from "@/lib/data";
import ClassCard from "./ClassCard";
import Kinetic from "./Kinetic";
import { WhatsAppIcon } from "./icons";

export default function Classes() {
  return (
    <section id="classes" className="frame bg-teal-deep text-white">
      <div className="wrap flex h-full flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2" data-reveal>
          <Kinetic text="Yoga Classes" className="h2 !text-white" />
          <p className="lead !text-white/80">Thirteen styles, from athletic Ashtanga to restorative stillness. All levels welcome.</p>
        </div>

        {/* 7 x 2 tall cards on desktop so the portrait photos keep the whole pose */}
        <ul className="classes-grid">
          {CLASSES.map((c) => (
            <ClassCard key={c.name} name={c.name} text={c.text} img={c.img} pos={c.pos} />
          ))}
          <li className="relative flex flex-col justify-between gap-4 overflow-clip rounded-[var(--radius)] bg-brass p-[clamp(14px,1.2vw,20px)] text-[#1d1408]" data-reveal>
            <img src="/img/logo-teal-mark.webp" alt="" width={104} height={130} className="pointer-events-none absolute -bottom-4 -right-6 w-[120px] opacity-20" />
            <p className="relative text-[clamp(17px,1.3vw,21px)] font-light leading-snug">Not sure where to begin? Tell us how you like to move.</p>
            <a href={waLink("Hello, could you suggest a class for me?")} target="_blank" rel="noopener" className="btn relative self-start bg-teal-deep px-4 text-white hover:bg-teal">
              <WhatsAppIcon />
              Ask us
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
