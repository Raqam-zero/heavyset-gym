import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { BlurText } from "@/components/BlurText";

export function CtaSection() {
  return (
    <section className="pb-[32px]">
      <div className="container-hs">
        <Reveal>
          <div className="rounded-[28px] min-[810px]:rounded-[32px] bg-[#c6ff00] px-6 py-[72px] min-[810px]:px-10 min-[810px]:py-[104px] text-center flex flex-col items-center gap-6">
            <span className="font-mono-label text-[rgba(10,10,10,0.68)]">
              FIRST CLASS IS ON US
            </span>
            <h2 className="font-display text-[clamp(36px,6.4vw,92px)] leading-[0.94] font-extrabold uppercase tracking-[-0.04em] text-[#0a0a0a] max-w-[920px]">
              <span className="block">
                <BlurText text="NO EXCUSES." />
              </span>
              <span className="block">
                <BlurText text="JUST REPS." startDelay={180} />
              </span>
            </h2>
            <p className="max-w-[540px] text-[clamp(16px,1.35vw,19px)] leading-[1.55] tracking-[-0.01em] text-[rgba(10,10,10,0.72)]">
              Book a free trial class at any of our three locations. No
              contract, no pressure, just a really good workout.
            </p>
            <div className="pt-2">
              <PillButton href="/contact" variant="dark">
                Book free trial
              </PillButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
