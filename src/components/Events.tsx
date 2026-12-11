import { waLink } from "@/lib/data";
import Kinetic from "./Kinetic";
import { WhatsAppIcon } from "./icons";

const POSTERS = [
  { src: "/img/serenity-flyer.webp", w: 600, h: 851, alt: "Serenity in the Rain: a quiet rainy-season retreat at the Guanyin Yoga Shala" },
  { src: "/img/sound-healing.webp", w: 600, h: 851, alt: "Sound Healing Workshop with Tamuna at Guan Yin Yoga Shala" },
  { src: "/img/sound-bath.webp", w: 700, h: 700, alt: "Sacred Sound Bath Ritual with Abdi the Balinese healer" },
  { src: "/img/blue-lotus.webp", w: 700, h: 700, alt: "Meditation, Mantra and Blue Lotus evening session" },
];

export default function Events() {
  return (
    <section id="events" className="frame bg-ivory">
      <div className="wrap grid h-full grid-cols-1 gap-[var(--gap)] lg:grid-rows-[minmax(0,1fr)_auto]">
        {/* Top: words + featured offer */}
        <div className="events-top grid gap-[var(--gap)] lg:grid-cols-[minmax(300px,1fr)_auto] lg:items-stretch">
          <div className="flex flex-col justify-center gap-4" data-reveal>
            <Kinetic text="Events & Workshops" className="h2" />
            <p className="lead">Sound baths, mantra evenings and seasonal retreats, held in the shala under the gaze of Guan Yin.</p>
            <a href={waLink("Hello, what events are on at the shala this month?")} target="_blank" rel="noopener" className="btn btn-teal self-start">
              <WhatsAppIcon />
              Ask what’s on
            </a>
          </div>
          <div className="events-banner poster" data-reveal>
            <img
              src="/img/sacred-flow-1600.webp"
              srcSet="/img/sacred-flow-800.webp 800w, /img/sacred-flow-1600.webp 1600w"
              sizes="(min-width: 1024px) 60vw, 100vw"
              width={1600}
              height={666}
              alt="Sacred Flow Package: a ten-class yoga bundle for IDR 1.35M at Tugu's Guan Yin Yoga Shala"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Bottom: poster wall at natural ratios, never cropped */}
        <div className="events-wall">
          <ul className="events-row">
            {POSTERS.map((p) => (
              <li key={p.src} className="poster" style={{ aspectRatio: `${p.w} / ${p.h}` }} data-reveal>
                <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
