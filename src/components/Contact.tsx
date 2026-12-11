import { EMAIL, waLink } from "@/lib/data";
import Kinetic from "./Kinetic";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="frame frame-last bg-sand">
      <div className="wrap grid h-full grid-cols-1 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="relative min-h-[280px] overflow-clip rounded-[var(--radius)] border border-[var(--line)] bg-ivory" data-reveal>
          <iframe
            title="Map to Hotel Tugu Bali, Canggu"
            src="https://www.google.com/maps?q=Hotel+Tugu+Bali,+Jl.+Pantai+Batu+Bolong,+Canggu&output=embed"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="flex min-h-0 flex-col justify-center gap-[clamp(12px,2vh,22px)] py-2" data-reveal>
          <Kinetic text="Visit the Shala" className="h2" />
          <p className="lead">On the upper floor of Hotel Tugu Bali, Canggu Beach. Classes every day of the week.</p>
          <ul className="grid gap-1 text-[16px]">
            <li className="flex gap-3 py-[10px]">
              <PinIcon className="mt-[2px] h-5 w-5 shrink-0 text-teal" />
              <span>Hotel Tugu Bali, Jl. Pantai Batu Bolong, Canggu Beach, Bali</span>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="h-5 w-5 shrink-0 text-teal" />
              <span>
                <a href="tel:+623614731701" className="tap hover:text-teal">+62 361 4731 701</a>
                <span className="text-[var(--muted)]"> hotel, </span>
                <a href="tel:+6281337020904" className="tap hover:text-teal">+62 813 3702 0904</a>
                <span className="text-[var(--muted)]"> mobile</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon className="h-5 w-5 shrink-0 text-teal" />
              <a href={`mailto:${EMAIL}`} className="tap hover:text-teal">{EMAIL}</a>
            </li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-teal">
              <WhatsAppIcon />
              WhatsApp us
            </a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Guan Yin Yoga Shala enquiry")}`} className="btn btn-ghost">
              <MailIcon />
              Send an email
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-[var(--gap)]">
            <li className="rounded-[var(--radius)] border border-[var(--line)] bg-ivory px-4 py-3">
              <p className="text-[14px] text-[var(--muted)]">Class times</p>
              <p className="tabular-nums font-semibold text-teal-deep">8 AM, 9.30 AM, 11.15 AM, 4.30 PM</p>
            </li>
            <li className="rounded-[var(--radius)] border border-[var(--line)] bg-ivory px-4 py-3">
              <p className="text-[14px] text-[var(--muted)]">Walk-in class</p>
              <p className="tabular-nums font-semibold text-teal-deep">IDR 150.000 per person</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
