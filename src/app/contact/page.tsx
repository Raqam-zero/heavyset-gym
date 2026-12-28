import type { Metadata } from "next";
import { LOCATIONS } from "@/data/heavyset";
import { ContactFormClient } from "@/components/sections/ContactFormClient";
import { BlurBlock, BlurText } from "@/components/BlurText";

export const metadata: Metadata = {
  title: "Free trial — Heavyset",
  description:
    "Tell us a little about you and pick a location. A coach will text you within the hour to lock in your first session.",
};

export default function ContactPage() {
  return (
    <div className="pt-[136px] pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs flex flex-col gap-14">
        {/* Header */}
        <header className="flex flex-col gap-5">
          <span className="font-mono-label text-[#c6ff00]">
            [ FIRST CLASS IS ON US ]
          </span>
          <h1 className="font-display text-[clamp(44px,8.2vw,116px)] leading-[0.9] font-extrabold uppercase tracking-[-0.04em]">
            <span className="block text-[#f5f5f0]">
              <BlurText text="BOOK A" immediate startDelay={80} />
            </span>
            <span className="block text-[#c6ff00]">
              <BlurText text="FREE" immediate startDelay={190} />
            </span>
            <span className="block text-[#c6ff00]">
              <BlurText text="TRIAL" immediate startDelay={280} />
            </span>
          </h1>
          <BlurBlock immediate delay={340}>
            <p className="max-w-[520px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] text-[rgba(245,245,240,0.62)]">
              Tell us a little about you and pick a location. A coach will text
              you within the hour to lock in your first session.
            </p>
          </BlurBlock>
        </header>

        {/* Form + Locations Grid */}
        <div className="grid grid-cols-1 min-[1024px]:grid-cols-12 gap-6 items-start">
          <div className="min-[1024px]:col-span-7">
            <ContactFormClient />
          </div>

          <aside className="min-[1024px]:col-span-5 rounded-[24px] min-[810px]:rounded-[32px] bg-[#c6ff00] text-[#0a0a0a] p-7 min-[810px]:p-9 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-4">
              <span className="font-mono-label text-[rgba(10,10,10,0.65)]">
                FIND US
              </span>
              <h2 className="font-display text-[clamp(32px,4vw,52px)] leading-[0.94] font-extrabold uppercase tracking-[-0.04em] text-[#0a0a0a]">
                <span className="block">
                  <BlurText text="THREE" />
                </span>
                <span className="block">
                  <BlurText text="GYMS." startDelay={120} />
                </span>
                <span className="block">
                  <BlurText text="ONE" startDelay={200} />
                </span>
                <span className="block">
                  <BlurText text="CREW." startDelay={280} />
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[rgba(10,10,10,0.14)] border-t border-[rgba(10,10,10,0.14)]">
              {LOCATIONS.map((loc) => (
                <div key={loc.city} className="py-4 flex flex-col gap-1">
                  <span className="font-mono-label text-[rgba(10,10,10,0.58)]">
                    {loc.city}
                  </span>
                  <span className="text-[18px] font-semibold text-[#0a0a0a]">
                    {loc.address}
                  </span>
                </div>
              ))}
              <div className="pt-4 flex flex-col gap-1">
                <span className="font-mono-label text-[rgba(10,10,10,0.58)]">
                  EMAIL
                </span>
                <a
                  href="mailto:hello@heavyset.fit"
                  className="text-[18px] font-semibold text-[#0a0a0a] hover:underline"
                >
                  hello@heavyset.fit
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
