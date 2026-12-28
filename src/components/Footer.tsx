"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { PillButton } from "./PillButton";
import { PlusIcon } from "./icons";

export function Footer() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[rgba(245,245,240,0.12)] pt-[72px] pb-[32px]">
      <div className="container-hs">
        {/* Top Row */}
        <div className="grid grid-cols-1 min-[810px]:grid-cols-12 gap-10 pb-16">
          {/* Newsletter */}
          <div className="min-[810px]:col-span-5 flex flex-col items-start gap-4">
            <span className="font-mono-label text-[#c6ff00]">
              STAY IN THE LOOP
            </span>
            <p className="text-[16px] leading-[1.55] text-[rgba(245,245,240,0.78)] max-w-[340px]">
              New programs, open-gym events and member-only drops. One email a
              month.
            </p>
            <Dialog.Root
              open={dialogOpen}
              onOpenChange={(next) => {
                setDialogOpen(next);
                if (!next) {
                  setSubscribed(false);
                  setEmail("");
                }
              }}
            >
              <Dialog.Trigger asChild>
                <div>
                  <PillButton variant="outline-dark">Join the list</PillButton>
                </div>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border border-[rgba(245,245,240,0.12)] bg-[#151515] p-8 shadow-2xl focus:outline-none">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="font-mono-label text-[#c6ff00] block mb-2">
                        STAY IN THE LOOP
                      </span>
                      <Dialog.Title className="font-display text-[26px] leading-[1.05] font-extrabold uppercase tracking-[-0.03em] text-[#f5f5f0]">
                        ONE EMAIL A MONTH.
                      </Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close modal"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(245,245,240,0.18)] text-[#f5f5f0] hover:bg-[rgba(245,245,240,0.08)] cursor-pointer"
                      >
                        <PlusIcon size={18} className="rotate-45" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="text-[15px] leading-[1.5] text-[rgba(245,245,240,0.62)] mb-6">
                    New programs, open-gym events and member-only drops. Zero
                    spam.
                  </Dialog.Description>

                  {subscribed ? (
                    <div className="rounded-[16px] bg-[#c6ff00] p-5 text-[#0a0a0a]">
                      <p className="font-display text-[18px] font-extrabold uppercase tracking-[-0.02em]">
                        YOU&apos;RE ON THE LIST.
                      </p>
                      <p className="mt-1 text-[14px] text-[rgba(10,10,10,0.72)]">
                        Watch your inbox for our next monthly drop.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubscribe}
                      className="flex flex-col gap-3"
                    >
                      <label
                        htmlFor="newsletter-email"
                        className="font-mono-label text-[rgba(245,245,240,0.62)]"
                      >
                        EMAIL
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-[12px] border border-[rgba(245,245,240,0.14)] bg-[#0a0a0a] px-4 py-3 text-[15px] text-[#f5f5f0] placeholder:text-[rgba(245,245,240,0.35)] focus:border-[#c6ff00] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="mt-2 w-full rounded-full bg-[#c6ff00] py-3.5 text-[15px] font-semibold text-[#0a0a0a] hover:bg-[#d2ff33] transition-colors cursor-pointer"
                      >
                        Subscribe
                      </button>
                    </form>
                  )}
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>

          {/* Link Columns */}
          <div className="min-[810px]:col-span-7 grid grid-cols-3 gap-8">
            <div className="flex flex-col gap-3.5">
              <span className="font-mono-label text-[rgba(245,245,240,0.45)]">
                TRAIN
              </span>
              <Link
                href="/classes"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Classes
              </Link>
              <Link
                href="/coaches"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Coaches
              </Link>
              <Link
                href="/membership"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Membership
              </Link>
            </div>

            <div className="flex flex-col gap-3.5">
              <span className="font-mono-label text-[rgba(245,245,240,0.45)]">
                INFO
              </span>
              <Link
                href="/contact"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Free trial
              </Link>
              <Link
                href="/contact"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/privacy"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Privacy
              </Link>
            </div>

            <div className="flex flex-col gap-3.5">
              <span className="font-mono-label text-[rgba(245,245,240,0.45)]">
                FOLLOW
              </span>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                X / Twitter
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        {/* Giant Full-Width Wordmark */}
        <div className="py-6 select-none overflow-hidden">
          <p className="font-display text-[clamp(48px,14.2vw,208px)] leading-[0.85] font-extrabold tracking-[-0.05em] text-[#f5f5f0] uppercase text-center whitespace-nowrap">
            HEAVYSET
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 pt-6 border-t border-[rgba(245,245,240,0.12)] flex flex-col min-[810px]:flex-row items-start min-[810px]:items-center justify-between gap-3">
          <p className="text-[13px] text-[rgba(245,245,240,0.5)]">
            © 2026 Heavyset Training Co. All rights reserved.
          </p>
          <p className="font-mono-label text-[rgba(245,245,240,0.5)]">
            OPEN 24/7 · BROOKLYN · AUSTIN · LA
          </p>
        </div>
      </div>
    </footer>
  );
}
