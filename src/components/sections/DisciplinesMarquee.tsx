import { DISCIPLINES } from "@/data/heavyset";
import { AsteriskIcon } from "@/components/icons";

export function DisciplinesMarquee() {
  const track = [...DISCIPLINES, ...DISCIPLINES];

  return (
    <div
      className="relative z-20 -mt-5 mb-2 overflow-x-clip py-6 select-none"
      aria-label="Training disciplines"
    >
      <div className="-mx-6 h-[76px] min-[810px]:h-[96px] bg-[#c6ff00] text-[#0a0a0a] flex items-center -rotate-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
        <div className="animate-marquee-disciplines flex items-center">
          {track.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center shrink-0"
            >
              <span className="font-display text-[clamp(28px,3.3vw,48px)] leading-[0.92] font-extrabold uppercase tracking-[-0.04em] px-6 min-[810px]:px-8">
                {item}
              </span>
              <AsteriskIcon
                size={26}
                strokeWidth={2}
                className="text-[#0a0a0a] shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
