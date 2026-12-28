import { STATS } from "@/data/heavyset";
import { Reveal } from "@/components/Reveal";

export function NumbersSection() {
  return (
    <section className="pt-[88px] min-[1200px]:pt-[112px] pb-[40px]">
      <div className="container-hs">
        <div className="border-t border-[rgba(245,245,240,0.12)] pt-10 grid grid-cols-2 min-[810px]:grid-cols-4 gap-y-10 gap-x-6">
          {STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="flex flex-col gap-3">
                <span className="font-display text-[clamp(40px,5.2vw,76px)] leading-[0.92] font-extrabold tracking-[-0.04em] text-[#f5f5f0]">
                  {stat.value}
                </span>
                <span className="font-mono-label text-[rgba(245,245,240,0.58)]">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
