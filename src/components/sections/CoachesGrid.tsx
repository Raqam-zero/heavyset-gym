import Image from "next/image";
import Link from "next/link";
import { COACHES, type CoachItem } from "@/data/heavyset";
import { Reveal } from "@/components/Reveal";

interface CoachesGridProps {
  coaches?: CoachItem[];
}

export function CoachesGrid({ coaches = COACHES }: CoachesGridProps) {
  return (
    <div className="grid grid-cols-1 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3 gap-x-5 gap-y-10">
      {coaches.map((coach, idx) => (
        <Reveal key={coach.slug} delay={(idx % 3) * 80}>
          <Link
            href={`/coaches/${coach.slug}`}
            className="group flex flex-col gap-4"
          >
            {/* Portrait */}
            <div className="relative aspect-[443/540] w-full overflow-hidden rounded-[24px] bg-[#151515]">
              <Image
                src={coach.image}
                alt={`${coach.name} — ${coach.role}`}
                width={coach.imageWidth}
                height={coach.imageHeight}
                sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 33vw"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              {/* Specialty Pill */}
              <span className="absolute top-4 left-4 rounded-full bg-[#c6ff00] px-3 py-1 font-mono-label text-[#0a0a0a]">
                {coach.specialty}
              </span>
            </div>

            {/* Meta Row */}
            <div className="flex items-end justify-between gap-4 px-1">
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-[22px] min-[1200px]:text-[24px] leading-[1.1] font-extrabold uppercase tracking-[-0.03em] text-[#f5f5f0] group-hover:text-[#c6ff00] transition-colors">
                  {coach.name}
                </h3>
                <span className="text-[13px] leading-[19.5px] text-[rgba(245,245,240,0.62)]">
                  {coach.role}
                </span>
              </div>

              <div className="flex items-baseline gap-1 font-mono text-[14px] leading-[19.6px] font-medium shrink-0">
                <span className="text-[#c6ff00]">{coach.years}</span>
                <span className="text-[rgba(245,245,240,0.62)]">yrs</span>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
