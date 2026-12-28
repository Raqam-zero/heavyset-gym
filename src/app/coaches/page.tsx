import type { Metadata } from "next";
import { CoachesGrid } from "@/components/sections/CoachesGrid";
import { PillButton } from "@/components/PillButton";

export const metadata: Metadata = {
  title: "Coaches — Heavyset",
  description:
    "Certified coaches with competition backgrounds in powerlifting, boxing and athletics. Every one of them still trains here.",
};

export default function CoachesPage() {
  return (
    <div className="pt-[136px] pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs flex flex-col gap-16">
        {/* Header */}
        <header className="flex flex-col gap-5">
          <span className="font-mono-label text-[#c6ff00]">
            [ 6 COACHES · 3 LOCATIONS ]
          </span>
          <h1 className="font-display text-[clamp(44px,8.2vw,116px)] leading-[0.9] font-extrabold uppercase tracking-[-0.04em] text-[#f5f5f0]">
            THE <span className="text-[#c6ff00]">CREW</span>
          </h1>
          <p className="max-w-[560px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] text-[rgba(245,245,240,0.62)]">
            Certified coaches with competition backgrounds in powerlifting,
            boxing and athletics. Every one of them still trains here.
          </p>
        </header>

        <CoachesGrid />

        {/* Now Hiring Banner */}
        <section className="rounded-[28px] min-[810px]:rounded-[32px] bg-[#151515] border border-[rgba(245,245,240,0.1)] p-8 min-[810px]:p-12 flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <span className="font-mono-label text-[#c6ff00]">NOW HIRING</span>
            <h2 className="font-display text-[clamp(32px,4.5vw,60px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em] text-[#f5f5f0]">
              COACH WITH US
            </h2>
            <p className="text-[16px] leading-[1.6] text-[rgba(245,245,240,0.62)]">
              We are looking for coaches who care about technique as much as
              intensity. Send us your story and your certifications.
            </p>
          </div>
          <PillButton href="/contact" variant="volt">
            Apply now
          </PillButton>
        </section>
      </div>
    </div>
  );
}
