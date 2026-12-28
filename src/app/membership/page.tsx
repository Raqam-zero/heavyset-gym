import type { Metadata } from "next";
import { COMPARISON_ROWS } from "@/data/heavyset";
import { MembershipCards } from "@/components/sections/MembershipCards";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Membership — Heavyset",
  description:
    "Every plan includes the app, lockers, showers and your first class free. Upgrade or freeze whenever you want.",
};

export default function MembershipPage() {
  return (
    <div className="pt-[136px]">
      <div className="container-hs flex flex-col gap-16 pb-[96px] min-[1200px]:pb-[128px]">
        {/* Header */}
        <header className="flex flex-col gap-5">
          <span className="font-mono-label text-[#c6ff00]">
            [ MONTH TO MONTH · CANCEL ANYTIME ]
          </span>
          <h1 className="font-display text-[clamp(44px,8.2vw,116px)] leading-[0.9] font-extrabold uppercase tracking-[-0.04em]">
            <span className="block text-[#f5f5f0]">PICK YOUR</span>
            <span className="block text-[#c6ff00]">PLAN</span>
          </h1>
          <p className="max-w-[540px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] text-[rgba(245,245,240,0.62)]">
            Every plan includes the app, lockers, showers and your first class
            free. Upgrade or freeze whenever you want.
          </p>
        </header>

        {/* Pricing Cards */}
        <MembershipCards onDarkSurface />

        {/* Side by Side Matrix */}
        <section className="pt-8 flex flex-col gap-8">
          <div>
            <span className="font-mono-label text-[#c6ff00] block mb-3">
              SIDE BY SIDE
            </span>
            <h2 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em] text-[#f5f5f0]">
              WHAT&apos;S INCLUDED
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[24px] border border-[rgba(245,245,240,0.12)] bg-[#151515]">
            <table className="w-full min-w-[580px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(245,245,240,0.12)]">
                  <th className="py-5 px-6 font-mono-label text-[rgba(245,245,240,0.5)]">
                    Plan
                  </th>
                  <th className="py-5 px-6 font-mono-label text-[#f5f5f0]">
                    BASIC
                  </th>
                  <th className="py-5 px-6 font-mono-label text-[#c6ff00]">
                    PRO
                  </th>
                  <th className="py-5 px-6 font-mono-label text-[#f5f5f0]">
                    ELITE
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(245,245,240,0.08)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-6 text-[15px] text-[rgba(245,245,240,0.85)]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-[15px] text-[rgba(245,245,240,0.62)]">
                      {row.basic}
                    </td>
                    <td className="py-4 px-6 text-[15px] font-semibold text-[#c6ff00]">
                      {row.pro}
                    </td>
                    <td className="py-4 px-6 text-[15px] text-[#f5f5f0]">
                      {row.elite}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Member Questions FAQ */}
      <FaqSection
        eyebrow="BEFORE YOU JOIN"
        titleLine1="MEMBER"
        titleLine2="QUESTIONS"
      />
    </div>
  );
}
