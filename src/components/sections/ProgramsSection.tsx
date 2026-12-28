import Image from "next/image";
import { PROGRAMS, type ProgramItem } from "@/data/heavyset";
import { PillButton, type PillVariant } from "@/components/PillButton";
import { BlurBlock, BlurText } from "@/components/BlurText";

const cardStyles: Record<
  ProgramItem["theme"],
  {
    bg: string;
    eyebrow: string;
    title: string;
    desc: string;
    cta: PillVariant;
    border: string;
  }
> = {
  dark: {
    bg: "bg-[#151515]",
    eyebrow: "text-[rgba(245,245,240,0.58)]",
    title: "text-[#f5f5f0]",
    desc: "text-[rgba(245,245,240,0.62)]",
    cta: "volt",
    border: "border border-[rgba(245,245,240,0.08)]",
  },
  volt: {
    bg: "bg-[#c6ff00]",
    eyebrow: "text-[rgba(10,10,10,0.64)]",
    title: "text-[#0a0a0a]",
    desc: "text-[rgba(10,10,10,0.68)]",
    cta: "orange",
    border: "border border-[rgba(10,10,10,0.08)]",
  },
  orange: {
    bg: "bg-[#ff4f1a]",
    eyebrow: "text-[rgba(10,10,10,0.68)]",
    title: "text-[#0a0a0a]",
    desc: "text-[rgba(10,10,10,0.72)]",
    cta: "volt",
    border: "border border-[rgba(10,10,10,0.08)]",
  },
  bone: {
    bg: "bg-[#f5f5f0]",
    eyebrow: "text-[rgba(10,10,10,0.58)]",
    title: "text-[#0a0a0a]",
    desc: "text-[rgba(10,10,10,0.64)]",
    cta: "volt",
    border: "border border-[rgba(10,10,10,0.08)]",
  },
};

export function ProgramsSection() {
  return (
    <section className="py-[96px] min-[1200px]:py-[128px]">
      <div className="container-hs">
        {/* Section Header */}
        <div className="flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-8 mb-14 min-[1200px]:mb-16">
          <div>
            <span className="font-mono-label text-[#c6ff00] block mb-4">
              [ 01 ] PROGRAMS
            </span>
            <h2 className="font-display text-[clamp(38px,6.6vw,96px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em]">
              <span className="block text-[#f5f5f0]">
                <BlurText text="PICK YOUR" />
              </span>
              <span className="block text-[#c6ff00]">
                <BlurText text="POISON" startDelay={180} />
              </span>
            </h2>
          </div>

          <BlurBlock
            delay={180}
            className="flex flex-col items-start gap-6 max-w-[380px]"
          >
            <p className="text-[clamp(16px,1.3vw,19px)] leading-[1.55] tracking-[-0.01em] text-[rgba(245,245,240,0.62)]">
              Four ways to train, all coached, all scalable. Mix and match with
              any Pro or Elite membership.
            </p>
            <PillButton href="/classes" variant="outline-dark">
              All classes
            </PillButton>
          </BlurBlock>
        </div>

        {/* Sticky Stacking Card Deck */}
        <div className="relative flex flex-col gap-6">
          {PROGRAMS.map((program) => {
            const theme = cardStyles[program.theme];
            return (
              <article
                key={program.number}
                style={{ top: `${program.stickyTop}px` }}
                className={`min-[810px]:sticky rounded-[24px] min-[810px]:rounded-[32px] p-5 min-[810px]:p-7 shadow-[0_-12px_40px_rgba(0,0,0,0.35)] ${theme.bg} ${theme.border}`}
              >
                <div className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-6 min-[810px]:gap-8 items-center">
                  {/* Text column */}
                  <div className="min-[810px]:col-span-6 flex flex-col items-start justify-center gap-5 px-2 py-4 min-[810px]:px-6">
                    <span className={`font-mono-label ${theme.eyebrow}`}>
                      {program.number}
                    </span>
                    <h3
                      className={`font-display text-[clamp(36px,5.2vw,76px)] leading-[0.92] font-extrabold uppercase tracking-[-0.04em] ${theme.title}`}
                    >
                      {program.title}
                    </h3>
                    <p
                      className={`max-w-[440px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] tracking-[-0.01em] ${theme.desc}`}
                    >
                      {program.description}
                    </p>
                    <div className="pt-2">
                      <PillButton href={program.ctaHref} variant={theme.cta}>
                        {program.ctaLabel}
                      </PillButton>
                    </div>
                  </div>

                  {/* Image column */}
                  <div className="min-[810px]:col-span-6">
                    <div className="relative w-full aspect-[4/3] min-[810px]:aspect-[621/460] overflow-hidden rounded-[20px]">
                      <Image
                        src={program.image}
                        alt={program.imageAlt}
                        width={program.imageWidth}
                        height={program.imageHeight}
                        sizes="(max-width: 809px) 100vw, 48vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
