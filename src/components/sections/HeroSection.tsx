import Image from "next/image";
import { PillButton } from "@/components/PillButton";

export function HeroSection() {
  return (
    <section className="relative min-h-[820px] min-[1200px]:min-h-[900px] w-full flex flex-col justify-end overflow-hidden pt-[140px] pb-[48px]">
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-ropes.jpg"
          alt="Athlete training with heavy battle ropes inside Heavyset gym"
          width={1600}
          height={1068}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
        {/* Top & bottom readability shade matching reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.18) 38%, rgba(10,10,10,0.72) 76%, rgba(10,10,10,0.96) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="container-hs relative z-10 flex flex-col gap-6">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2.5 animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#c6ff00] px-3.5 py-1.5 font-mono-label text-[#0a0a0a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]" />
            OPEN 24/7
          </span>
          <span className="inline-flex items-center rounded-full border border-[rgba(245,245,240,0.24)] bg-[rgba(10,10,10,0.35)] backdrop-blur-sm px-3.5 py-1.5 font-mono-label text-[#f5f5f0]">
            FIRST CLASS FREE
          </span>
        </div>

        {/* Display H1 */}
        <h1 className="font-display text-[clamp(44px,8.6vw,124px)] leading-[0.9] font-extrabold uppercase tracking-[-0.04em] animate-fade-up animate-delay-100">
          <span className="block text-[#f5f5f0]">TRAIN HEAVY.</span>
          <span className="block text-[#c6ff00]">LIVE LOUD.</span>
        </h1>

        {/* Bottom Row: Lead copy + CTAs */}
        <div className="mt-2 flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-6 animate-fade-up animate-delay-200">
          <p className="max-w-[500px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] tracking-[-0.01em] text-[#f5f5f0]">
            Strength, boxing and conditioning under one roof. Coached classes
            from 6am to 10pm, open gym around the clock and a crew that will not
            let you skip leg day.
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PillButton href="/contact" variant="volt">
              Book free trial
            </PillButton>
            <PillButton href="/classes" variant="outline-dark">
              See classes
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
