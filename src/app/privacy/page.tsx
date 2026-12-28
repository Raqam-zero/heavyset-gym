import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Heavyset",
  description: "How Heavyset Training Co. collects, uses and protects your data.",
};

const POLICY_SECTIONS = [
  {
    title: "What we collect",
    body: "When you join or book a trial we collect your name, email, phone number and payment details. Payments are processed by our billing partner and we never store full card numbers.",
  },
  {
    title: "How we use it",
    body: "We use your details to manage your membership, book classes and, if you opt in, send our monthly newsletter. We never sell your data.",
  },
  {
    title: "Check-ins and cameras",
    body: "We log gym check-ins to keep the building safe 24/7. CCTV covers entrances and the gym floor, never changing rooms.",
  },
  {
    title: "Your rights",
    body: "You can ask for a copy of your data, correct it or ask us to delete it at any time by writing to privacy@heavyset.fit. We reply within 30 days.",
  },
  {
    title: "Contact",
    body: "Heavyset Training Co., 212 Kent Ave, Brooklyn, NY 11249. privacy@heavyset.fit",
  },
];

export default function PrivacyPage() {
  return (
    <div className="pt-[136px] pb-[96px] min-[1200px]:pb-[128px]">
      <div className="container-hs max-w-[880px]">
        <header className="flex flex-col gap-5 mb-14">
          <span className="font-mono-label text-[#c6ff00]">
            [ LAST UPDATED 1 OCTOBER 2026 ]
          </span>
          <h1 className="font-display text-[clamp(38px,6.5vw,84px)] leading-[0.94] font-extrabold uppercase tracking-[-0.04em] text-[#f5f5f0]">
            PRIVACY POLICY
          </h1>
        </header>

        <div className="divide-y divide-[rgba(245,245,240,0.12)] border-y border-[rgba(245,245,240,0.12)]">
          {POLICY_SECTIONS.map((sec) => (
            <section key={sec.title} className="py-8 flex flex-col gap-3">
              <h2 className="font-display text-[22px] font-extrabold uppercase tracking-[-0.02em] text-[#f5f5f0]">
                {sec.title}
              </h2>
              <p className="text-[16px] leading-[1.65] text-[rgba(245,245,240,0.68)]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
