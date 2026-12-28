import type { Metadata } from "next";
import Image from "next/image";
import { ClassesScheduleClient } from "@/components/sections/ClassesScheduleClient";
import { PillButton } from "@/components/PillButton";
import { BlurBlock, BlurText } from "@/components/BlurText";

export const metadata: Metadata = {
  title: "Classes — Heavyset",
  description:
    "Every class is coached, capped at 16 people and scaled to your level. Book through the app or just show up.",
};

export default function ClassesPage() {
  return (
    <div className="pt-[136px] pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs flex flex-col gap-16">
        {/* Header */}
        <header className="flex flex-col gap-5">
          <span className="font-mono-label text-[#c6ff00]">
            [ 60+ CLASSES EVERY WEEK ]
          </span>
          <h1 className="font-display text-[clamp(44px,8.2vw,116px)] leading-[0.9] font-extrabold uppercase tracking-[-0.04em]">
            <span className="block text-[#f5f5f0]">
              <BlurText text="FIND YOUR" immediate startDelay={80} />
            </span>
            <span className="block text-[#c6ff00]">
              <BlurText text="CLASS" immediate startDelay={220} />
            </span>
          </h1>
          <BlurBlock immediate delay={300}>
            <p className="max-w-[520px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] text-[rgba(245,245,240,0.62)]">
              Every class is coached, capped at 16 people and scaled to your
              level. Book through the app or just show up.
            </p>
          </BlurBlock>
        </header>

        {/* Interactive Schedule + Sortable Trial Lineup */}
        <ClassesScheduleClient />

        {/* Personal Training Split Banner */}
        <section className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-5 items-stretch pt-4">
          <div className="min-[810px]:col-span-6 relative aspect-[4/3] min-[810px]:aspect-auto min-[810px]:min-h-[420px] overflow-hidden rounded-[28px] min-[810px]:rounded-[32px]">
            <Image
              src="/images/program-boxing.jpg"
              alt="One-on-one personal training session at Heavyset"
              width={1600}
              height={1070}
              sizes="(max-width: 809px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-[810px]:col-span-6 rounded-[28px] min-[810px]:rounded-[32px] bg-[#c6ff00] text-[#0a0a0a] p-8 min-[1200px]:p-12 flex flex-col justify-center items-start gap-5">
            <span className="font-mono-label text-[rgba(10,10,10,0.68)]">
              PERSONAL TRAINING
            </span>
            <h2 className="font-display text-[clamp(36px,4.8vw,68px)] leading-[0.94] font-extrabold uppercase tracking-[-0.04em] text-[#0a0a0a]">
              <span className="block">
                <BlurText text="ONE ON" />
              </span>
              <span className="block">
                <BlurText text="ONE" startDelay={160} />
              </span>
            </h2>
            <p className="max-w-[440px] text-[clamp(16px,1.25vw,18px)] leading-[1.55] text-[rgba(10,10,10,0.75)]">
              Eight sessions a month with your own coach, a custom plan and
              weekly check-ins. Included with Elite, available as an add-on for
              every other plan.
            </p>
            <div className="pt-2">
              <PillButton href="/contact" variant="orange">
                Book a session
              </PillButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
