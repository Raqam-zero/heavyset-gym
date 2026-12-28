"use client";

import { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { Reveal } from "@/components/Reveal";
import { BlurText } from "@/components/BlurText";

function getBmiCategory(bmi: number): {
  label: string;
  badgeBg: string;
  badgeText: string;
} {
  if (bmi < 18.5) {
    return {
      label: "UNDERWEIGHT",
      badgeBg: "bg-[#60b6ff]",
      badgeText: "text-[#0a0a0a]",
    };
  }
  if (bmi < 25) {
    return {
      label: "HEALTHY",
      badgeBg: "bg-[#c6ff00]",
      badgeText: "text-[#0a0a0a]",
    };
  }
  if (bmi < 30) {
    return {
      label: "OVERWEIGHT",
      badgeBg: "bg-[#ffb800]",
      badgeText: "text-[#0a0a0a]",
    };
  }
  return {
    label: "OBESE",
    badgeBg: "bg-[#ff4f1a]",
    badgeText: "text-[#0a0a0a]",
  };
}

export function BmiCalculatorSection() {
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(78);

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const bmiDisplay = bmi.toFixed(1);
  const category = getBmiCategory(bmi);

  // Map BMI 14..40 to 0%..100%
  const indicatorPercent = Math.max(
    2,
    Math.min(98, ((bmi - 14) / (40 - 14)) * 100)
  );

  return (
    <section className="pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs">
        <Reveal>
          <div className="rounded-[24px] min-[810px]:rounded-[32px] bg-[#151515] border border-[rgba(245,245,240,0.08)] p-6 min-[810px]:p-10 min-[1200px]:p-12">
            <div className="grid grid-cols-1 min-[1024px]:grid-cols-12 gap-10 min-[1200px]:gap-12 items-center">
              {/* Left Copy */}
              <div className="min-[1024px]:col-span-6 flex flex-col gap-5">
                <span className="font-mono-label text-[#c6ff00]">
                  [ 03 ] KNOW YOUR NUMBERS
                </span>
                <h2 className="font-display text-[clamp(34px,4.4vw,64px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em]">
                  <span className="block text-[#f5f5f0]">
                    <BlurText text="START WHERE" />
                  </span>
                  <span className="block text-[#c6ff00]">
                    <BlurText text="YOU ARE" startDelay={160} />
                  </span>
                </h2>
                <p className="max-w-[480px] text-[clamp(15px,1.25vw,18px)] leading-[1.55] text-[rgba(245,245,240,0.62)]">
                  Drag the sliders to get your BMI in seconds. It is only a
                  starting point: your coach will do a full body composition
                  scan on your first visit.
                </p>
              </div>

              {/* Right Interactive Panel */}
              <div className="min-[1024px]:col-span-6 rounded-[24px] bg-[#0a0a0a] border border-[rgba(245,245,240,0.08)] p-6 min-[810px]:p-8 flex flex-col gap-7">
                {/* Height Slider */}
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[rgba(245,245,240,0.58)]">
                      HEIGHT
                    </span>
                    <span className="font-mono text-[18px] font-bold text-[#f5f5f0] tabular-nums">
                      {heightCm} cm
                    </span>
                  </div>
                  <Slider.Root
                    value={[heightCm]}
                    onValueChange={([v]) => setHeightCm(v)}
                    min={140}
                    max={220}
                    step={1}
                    aria-label="Height in centimeters"
                    className="relative flex h-5 w-full touch-none select-none items-center cursor-pointer"
                  >
                    <Slider.Track className="relative h-[6px] w-full grow overflow-hidden rounded-full bg-[rgba(245,245,240,0.16)]">
                      <Slider.Range className="absolute h-full bg-[#c6ff00]" />
                    </Slider.Track>
                    <Slider.Thumb className="block h-5 w-5 rounded-full bg-[#c6ff00] border-2 border-[#0a0a0a] shadow-md transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#c6ff00]/60" />
                  </Slider.Root>
                </div>

                {/* Weight Slider */}
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[rgba(245,245,240,0.58)]">
                      WEIGHT
                    </span>
                    <span className="font-mono text-[18px] font-bold text-[#f5f5f0] tabular-nums">
                      {weightKg} kg
                    </span>
                  </div>
                  <Slider.Root
                    value={[weightKg]}
                    onValueChange={([v]) => setWeightKg(v)}
                    min={40}
                    max={160}
                    step={1}
                    aria-label="Weight in kilograms"
                    className="relative flex h-5 w-full touch-none select-none items-center cursor-pointer"
                  >
                    <Slider.Track className="relative h-[6px] w-full grow overflow-hidden rounded-full bg-[rgba(245,245,240,0.16)]">
                      <Slider.Range className="absolute h-full bg-[#c6ff00]" />
                    </Slider.Track>
                    <Slider.Thumb className="block h-5 w-5 rounded-full bg-[#c6ff00] border-2 border-[#0a0a0a] shadow-md transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#c6ff00]/60" />
                  </Slider.Root>
                </div>

                {/* Result Display */}
                <div className="pt-4 border-t border-[rgba(245,245,240,0.1)] flex flex-col gap-4">
                  <div className="flex items-end justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono-label text-[rgba(245,245,240,0.58)]">
                        YOUR BMI
                      </span>
                      <span className="font-display text-[clamp(44px,4.5vw,60px)] leading-[0.95] font-extrabold tracking-[-0.04em] text-[#c6ff00] tabular-nums">
                        {bmiDisplay}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-4 py-1.5 font-mono-label font-bold ${category.badgeBg} ${category.badgeText}`}
                    >
                      {category.label}
                    </span>
                  </div>

                  {/* Gradient Spectrum Indicator */}
                  <div className="relative h-2.5 w-full rounded-full overflow-visible mt-1">
                    <div
                      className="h-full w-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, #60b6ff 0%, #c6ff00 38%, #ffb800 68%, #ff4f1a 100%)",
                      }}
                    />
                    <div
                      style={{ left: `${indicatorPercent}%` }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#f5f5f0] border-[3px] border-[#0a0a0a] shadow-md transition-[left] duration-150"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
