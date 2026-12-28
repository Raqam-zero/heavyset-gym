import type { Metadata } from "next";
import { COMPARISON_ROWS } from "@/data/heavyset";
import { MembershipCards } from "@/components/sections/MembershipCards";
import { FaqSection } from "@/components/sections/FaqSection";
import { CheckIcon } from "@/components/icons";
import { BlurBlock, BlurText } from "@/components/BlurText";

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
            <span className="block text-[#f5f5f0]">
              <BlurText text="PICK YOUR" immediate startDelay={80} />
            </span>
            <span className="block text-[#c6ff00]">
              <BlurText text="PLAN" immediate startDelay={220} />
            </span>
          </h1>
          <BlurBlock immediate delay={300}>
            <p className="max-w-[540px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] text-[rgba(245,245,240,0.62)]">
              Every plan includes the app, lockers, showers and your first class
              free. Upgrade or freeze whenever you want.
            </p>
          </BlurBlock>
        </header>

        {/* Pricing Cards */}
        <MembershipCards onDarkSurface />

        {/* Side by Side Matrix — Exact Reference Table */}
        <section className="pt-8 flex flex-col gap-8">
          <div>
            <span className="font-mono-label text-[#c6ff00] block mb-3">
              SIDE BY SIDE
            </span>
            <h2 className="font-display text-[clamp(36px,5.2vw,68px)] leading-[0.94] font-extrabold uppercase tracking-[-0.04em]">
              <span className="block text-[#f5f5f0]">
                <BlurText text="WHAT'S" />
              </span>
              <span className="block text-[#c6ff00]">
                <BlurText text="INCLUDED" startDelay={140} />
              </span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[24px] border border-[rgba(245,245,240,0.12)] bg-[#0a0a0a]">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr className="border-b border-[rgba(245,245,240,0.12)] bg-[#151515]">
                  <th
                    className="py-5 px-6 text-left font-mono-label text-transparent select-none"
                    aria-label="Feature"
                  >
                    Feature
                  </th>
                  <th className="py-5 px-6 text-center font-mono-label text-[rgba(245,245,240,0.68)]">
                    BASIC
                  </th>
                  <th className="py-5 px-6 text-center font-mono-label text-[#c6ff00]">
                    PRO
                  </th>
                  <th className="py-5 px-6 text-center font-mono-label text-[rgba(245,245,240,0.68)]">
                    ELITE
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(245,245,240,0.08)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-[rgba(245,245,240,0.02)] transition-colors"
                  >
                    <td className="py-5 px-6 text-[15px] text-[rgba(245,245,240,0.88)]">
                      {row.feature}
                    </td>
                    {[row.basic, row.pro, row.elite].map((cell, cIdx) => (
                      <td
                        key={`${row.feature}-${cIdx}`}
                        className="py-5 px-6 text-center font-mono text-[13px] text-[rgba(245,245,240,0.68)]"
                      >
                        {cell === "✓" ? (
                          <span className="inline-flex items-center justify-center text-[#c6ff00]">
                            <CheckIcon size={16} strokeWidth={2} />
                          </span>
                        ) : cell === "—" ? (
                          <span className="text-[rgba(245,245,240,0.3)]">—</span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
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
        subtitle=""
      />
    </div>
  );
}
