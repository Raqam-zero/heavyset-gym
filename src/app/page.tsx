import { HeroSection } from "@/components/sections/HeroSection";
import { DisciplinesMarquee } from "@/components/sections/DisciplinesMarquee";
import { NumbersSection } from "@/components/sections/NumbersSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { CoachesGrid } from "@/components/sections/CoachesGrid";
import { BmiCalculatorSection } from "@/components/sections/BmiCalculatorSection";
import { MembershipCards } from "@/components/sections/MembershipCards";
import { ReviewsMarquee } from "@/components/sections/ReviewsMarquee";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { PillButton } from "@/components/PillButton";
import { LetsGoCursorZone } from "@/components/LetsGoCursor";
import { BlurBlock, BlurText } from "@/components/BlurText";

export default function HomePage() {
  return (
    <>
      {/* Custom "LET'S GO" cursor active from Hero until Pick Your Poison */}
      <LetsGoCursorZone>
        <HeroSection />
        <DisciplinesMarquee />
        <NumbersSection />
      </LetsGoCursorZone>

      <ProgramsSection />

      {/* [ 02 ] THE CREW */}
      <section className="py-[96px] min-[1200px]:py-[128px]">
        <div className="container-hs">
          <div className="flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-8 mb-14 min-[1200px]:mb-16">
            <div>
              <span className="font-mono-label text-[#c6ff00] block mb-4">
                [ 02 ] THE CREW
              </span>
              <h2 className="font-display text-[clamp(38px,6.6vw,96px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em]">
                <span className="block text-[#f5f5f0]">
                  <BlurText text="COACHES" />
                </span>
                <span className="block text-[#f5f5f0]">
                  <BlurText text="WHO" startDelay={140} />{" "}
                  <span className="text-[#c6ff00]">
                    <BlurText text="LIFT" startDelay={200} />
                  </span>
                </span>
                <span className="block text-[#c6ff00]">
                  <BlurText text="WITH YOU" startDelay={260} />
                </span>
              </h2>
            </div>

            <BlurBlock
              delay={180}
              className="flex flex-col items-start gap-6 max-w-[380px]"
            >
              <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.55] tracking-[-0.01em] text-[rgba(245,245,240,0.62)]">
                Certified, competitive and genuinely nice. Every coach programs,
                cues and checks in on you personally.
              </p>
              <PillButton href="/coaches" variant="outline-dark">
                Meet the team
              </PillButton>
            </BlurBlock>
          </div>

          <CoachesGrid />
        </div>
      </section>

      {/* [ 03 ] KNOW YOUR NUMBERS */}
      <BmiCalculatorSection />

      {/* [ 04 ] MEMBERSHIP (Light bone-white section) */}
      <section className="bg-[#f5f5f0] text-[#0a0a0a] py-[96px] min-[1200px]:py-[128px]">
        <div className="container-hs">
          <div className="flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-8 mb-14 min-[1200px]:mb-16">
            <div>
              <span className="font-mono-label text-[#0a0a0a] block mb-4">
                <span className="inline-block rounded-full bg-[#c6ff00] px-2.5 py-0.5 mr-2">
                  [ 04 ]
                </span>
                MEMBERSHIP
              </span>
              <h2 className="font-display text-[clamp(38px,6.6vw,96px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em]">
                <span className="block text-[#0a0a0a]">
                  <BlurText text="NO" />
                </span>
                <span className="block text-[#0a0a0a]">
                  <BlurText text="CONTRACTS." startDelay={140} />
                </span>
                <span className="block text-[#c6ff00]">
                  <BlurText text="NO EXCUSES." startDelay={240} />
                </span>
              </h2>
            </div>

            <BlurBlock delay={180}>
              <p className="max-w-[360px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] tracking-[-0.01em] text-[rgba(10,10,10,0.68)]">
                Month to month on every plan. Freeze or cancel from the app
                whenever you need.
              </p>
            </BlurBlock>
          </div>

          <MembershipCards />
        </div>
      </section>

      {/* [ 05 ] MEMBERS SAY */}
      <ReviewsMarquee />

      {/* [ 06 ] GOOD TO KNOW */}
      <FaqSection />

      {/* Final CTA */}
      <CtaSection />
    </>
  );
}
