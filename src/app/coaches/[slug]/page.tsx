import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COACHES } from "@/data/heavyset";
import { CoachesGrid } from "@/components/sections/CoachesGrid";
import { PillButton } from "@/components/PillButton";
import { BlurBlock, BlurText } from "@/components/BlurText";

export function generateStaticParams() {
  return COACHES.map((coach) => ({ slug: coach.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const coach = COACHES.find((c) => c.slug === slug);
  if (!coach) return { title: "Coach not found — Heavyset" };
  return {
    title: `${coach.name} — ${coach.role} at Heavyset`,
    description: coach.quote,
  };
}

export default async function CoachDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const coach = COACHES.find((c) => c.slug === slug);
  if (!coach) notFound();

  const otherCoaches = COACHES.filter((c) => c.slug !== coach.slug).slice(0, 3);
  const nameParts = coach.name.split(" ");

  return (
    <div className="pt-[120px] pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs flex flex-col gap-20">
        {/* Top Back Link */}
        <div className="flex flex-col gap-8">
          <Link
            href="/coaches"
            className="self-start text-[14px] font-medium text-[rgba(245,245,240,0.62)] hover:text-[#c6ff00] transition-colors"
          >
            ← All coaches
          </Link>

          {/* 2-Column Coach Profile */}
          <div className="grid grid-cols-1 min-[1024px]:grid-cols-12 gap-10 min-[1200px]:gap-14 items-start">
            <div className="min-[1024px]:col-span-5">
              <div className="relative aspect-[443/540] w-full overflow-hidden rounded-[28px] bg-[#151515]">
                <Image
                  src={coach.image}
                  alt={`${coach.name} — ${coach.role}`}
                  width={coach.imageWidth}
                  height={coach.imageHeight}
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="min-[1024px]:col-span-7 flex flex-col items-start gap-6">
              <span className="rounded-full bg-[#c6ff00] px-3.5 py-1 font-mono-label text-[#0a0a0a]">
                {coach.specialty}
              </span>

              <h1 className="font-display text-[clamp(44px,6.2vw,88px)] leading-[0.92] font-extrabold uppercase tracking-[-0.04em] text-[#f5f5f0]">
                {nameParts.map((part, idx) => (
                  <span key={`${part}-${idx}`} className="block">
                    <BlurText
                      text={part}
                      immediate
                      startDelay={80 + idx * 120}
                    />
                  </span>
                ))}
              </h1>

              <p className="text-[15px] text-[rgba(245,245,240,0.68)]">
                {coach.role} ·{" "}
                <span className="font-mono text-[#c6ff00] font-bold">
                  {coach.years}
                </span>{" "}
                years coaching
              </p>

              {/* Philosophy Card — Exact Reference Layout */}
              <BlurBlock immediate delay={260} className="w-full">
                <div className="w-full rounded-[20px] bg-[#151515] border border-[rgba(245,245,240,0.08)] p-6 min-[810px]:p-7 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-label text-[#c6ff00]">
                      COACHING PHILOSOPHY
                    </span>
                    <span className="text-[13px] text-[rgba(245,245,240,0.5)]">
                      In their words
                    </span>
                  </div>
                  <blockquote className="text-[clamp(22px,2.3vw,28px)] leading-[1.25] font-semibold tracking-[-0.02em] text-[#f5f5f0]">
                    {coach.quote}
                  </blockquote>
                </div>
              </BlurBlock>

              <BlurBlock
                immediate
                delay={340}
                className="flex flex-col gap-4 text-[16px] leading-[1.65] text-[rgba(245,245,240,0.68)] max-w-[600px]"
              >
                {coach.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </BlurBlock>

              <div className="pt-2">
                <PillButton href="/contact" variant="volt">
                  Train with this coach
                </PillButton>
              </div>
            </div>
          </div>
        </div>

        {/* More Coaches — Exact Reference Split Header & Volt CTA */}
        <section className="pt-8 flex flex-col gap-10">
          <div className="flex flex-col min-[810px]:flex-row min-[810px]:items-end justify-between gap-6">
            <div>
              <span className="font-mono-label text-[#c6ff00] block mb-3">
                KEEP EXPLORING
              </span>
              <h2 className="font-display text-[clamp(36px,5.2vw,68px)] leading-[0.94] font-extrabold uppercase tracking-[-0.04em]">
                <span className="block text-[#f5f5f0]">
                  <BlurText text="MORE" />
                </span>
                <span className="block text-[#c6ff00]">
                  <BlurText text="COACHES" startDelay={140} />
                </span>
              </h2>
            </div>
            <PillButton href="/coaches" variant="volt">
              All coaches
            </PillButton>
          </div>

          <CoachesGrid coaches={otherCoaches} />
        </section>
      </div>
    </div>
  );
}
