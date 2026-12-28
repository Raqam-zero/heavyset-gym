import { REVIEWS } from "@/data/heavyset";

export function ReviewsMarquee() {
  const track = [...REVIEWS, ...REVIEWS];

  return (
    <section className="py-[96px] min-[1200px]:py-[112px] overflow-x-clip">
      <div className="container-hs mb-10 text-center">
        <span className="font-mono-label text-[#c6ff00]">
          [ 05 ] MEMBERS SAY
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <div className="animate-marquee-reviews flex gap-5 pl-5">
          {track.map((review, idx) => (
            <article
              key={`${review.author}-${idx}`}
              className="w-[320px] min-[810px]:w-[420px] shrink-0 rounded-[24px] bg-[#151515] border border-[rgba(245,245,240,0.08)] p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <span
                  className="text-[15px] tracking-[0.12em] text-[#c6ff00]"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>
                <h3 className="text-[clamp(18px,1.5vw,22px)] leading-[1.28] font-semibold tracking-[-0.015em] text-[#f5f5f0]">
                  {review.quote}
                </h3>
              </div>
              <p className="text-[13px] leading-[1.5] text-[rgba(245,245,240,0.55)]">
                {review.author}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
