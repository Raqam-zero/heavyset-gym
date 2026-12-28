"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { FAQS } from "@/data/heavyset";
import { PlusIcon } from "@/components/icons";
import { BlurBlock, BlurText } from "@/components/BlurText";

interface FaqSectionProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
}

export function FaqSection({
  eyebrow = "[ 06 ] GOOD TO KNOW",
  titleLine1 = "QUESTIONS,",
  titleLine2 = "ANSWERED",
  subtitle = "Still unsure? Write to hello@heavyset.fit and a coach replies within the day.",
}: FaqSectionProps) {
  return (
    <section className="pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs">
        <div className="grid grid-cols-1 min-[1024px]:grid-cols-12 gap-10 min-[1200px]:gap-16 items-start">
          {/* Left Title Column */}
          <div className="min-[1024px]:col-span-5 min-[1024px]:sticky min-[1024px]:top-[104px] flex flex-col gap-5">
            <span className="font-mono-label text-[#c6ff00]">{eyebrow}</span>
            <h2 className="font-display text-[clamp(32px,3.5vw,50px)] leading-[0.95] font-extrabold uppercase tracking-[-0.04em]">
              <span className="block text-[#f5f5f0]">
                <BlurText text={titleLine1} />
              </span>
              {titleLine2 ? (
                <span className="block text-[#c6ff00]">
                  <BlurText text={titleLine2} startDelay={160} />
                </span>
              ) : null}
            </h2>
            {subtitle ? (
              <BlurBlock delay={180}>
                <p className="max-w-[380px] text-[16px] leading-[1.6] text-[rgba(245,245,240,0.62)]">
                  {subtitle}
                </p>
              </BlurBlock>
            ) : null}
          </div>

          {/* Right Accordion Column */}
          <div className="min-[1024px]:col-span-7">
            <Accordion.Root
              type="single"
              collapsible
              className="divide-y divide-[rgba(245,245,240,0.12)] border-y border-[rgba(245,245,240,0.12)]"
            >
              {FAQS.map((item, idx) => (
                <Accordion.Item key={item.question} value={`faq-${idx}`}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-6 text-left text-[18px] min-[810px]:text-[20px] leading-[1.35] font-semibold tracking-[-0.015em] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors cursor-pointer">
                      <span>{item.question}</span>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(245,245,240,0.18)] bg-transparent text-[#f5f5f0] transition-all duration-200 group-hover:border-[#c6ff00] group-hover:text-[#c6ff00] group-data-[state=open]:bg-[#c6ff00] group-data-[state=open]:border-[#c6ff00] group-data-[state=open]:text-[#0a0a0a]">
                        <PlusIcon
                          size={18}
                          strokeWidth={1.8}
                          className="transition-transform duration-200 group-data-[state=open]:rotate-45"
                        />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content overflow-hidden">
                    <p className="pb-6 pr-12 text-[16px] leading-[1.6] text-[rgba(245,245,240,0.68)]">
                      {item.answer}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
