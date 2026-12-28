import { PLANS } from "@/data/heavyset";
import { CheckIcon } from "@/components/icons";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";

interface MembershipCardsProps {
  onDarkSurface?: boolean;
}

export function MembershipCards({
  onDarkSurface = false,
}: MembershipCardsProps) {
  return (
    <div className="grid grid-cols-1 min-[1024px]:grid-cols-3 gap-5 items-stretch">
      {PLANS.map((plan, idx) => {
        const isFeatured = plan.featured;
        return (
          <Reveal key={plan.id} delay={idx * 80} className="h-full">
            <article
              className={`h-full rounded-[28px] min-[810px]:rounded-[32px] p-7 min-[810px]:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                isFeatured
                  ? "bg-[#c6ff00] text-[#0a0a0a] shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                  : onDarkSurface
                    ? "bg-[#151515] text-[#f5f5f0] border border-[rgba(245,245,240,0.1)]"
                    : "bg-[#0a0a0a] text-[#f5f5f0]"
              }`}
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className={`font-mono-label ${
                      isFeatured
                        ? "text-[#0a0a0a]"
                        : "text-[rgba(245,245,240,0.7)]"
                    }`}
                  >
                    {plan.name}
                  </span>
                  <span
                    className={`text-[13px] ${
                      isFeatured
                        ? "text-[rgba(10,10,10,0.68)]"
                        : "text-[rgba(245,245,240,0.58)]"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                {/* Price */}
                <p
                  className={`font-display text-[clamp(56px,6.2vw,96px)] leading-[0.92] font-extrabold tracking-[-0.04em] mb-5 ${
                    isFeatured ? "text-[#0a0a0a]" : "text-[#f5f5f0]"
                  }`}
                >
                  {plan.price}
                </p>

                {/* Description */}
                <p
                  className={`text-[15px] leading-[1.6] mb-7 ${
                    isFeatured
                      ? "text-[rgba(10,10,10,0.78)]"
                      : "text-[rgba(245,245,240,0.62)]"
                  }`}
                >
                  {plan.description}
                </p>

                {/* CTA */}
                <PillButton
                  href="/contact"
                  variant={
                    isFeatured
                      ? "orange"
                      : plan.id === "elite"
                        ? "orange"
                        : "outline-dark"
                  }
                  fullWidth
                >
                  {plan.ctaLabel}
                </PillButton>

                {/* Divider */}
                <div
                  className={`my-7 h-px w-full ${
                    isFeatured
                      ? "bg-[rgba(10,10,10,0.14)]"
                      : "bg-[rgba(245,245,240,0.12)]"
                  }`}
                />

                {/* Features */}
                <ul className="flex flex-col gap-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-[15px] leading-[1.45]"
                    >
                      <CheckIcon
                        size={16}
                        strokeWidth={2}
                        className={
                          isFeatured
                            ? "text-[#0a0a0a] shrink-0"
                            : "text-[#c6ff00] shrink-0"
                        }
                      />
                      <span
                        className={
                          isFeatured
                            ? "text-[#0a0a0a]"
                            : "text-[rgba(245,245,240,0.88)]"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
