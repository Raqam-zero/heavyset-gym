import { PillButton } from "@/components/PillButton";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] pt-[140px] pb-[96px] flex items-center">
      <div className="container-hs flex flex-col items-start gap-6">
        <span className="font-mono-label text-[#c6ff00]">[ 404 ]</span>
        <h1 className="font-display text-[clamp(44px,8vw,112px)] leading-[0.92] font-extrabold uppercase tracking-[-0.04em]">
          <span className="block text-[#f5f5f0]">PAGE NOT</span>
          <span className="block text-[#c6ff00]">FOUND</span>
        </h1>
        <p className="max-w-[440px] text-[17px] leading-[1.6] text-[rgba(245,245,240,0.62)]">
          That rack is empty. Head back to the gym floor and pick your next set.
        </p>
        <PillButton href="/" variant="volt">
          Back home
        </PillButton>
      </div>
    </div>
  );
}
