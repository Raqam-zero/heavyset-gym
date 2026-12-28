"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { DumbbellIcon, MenuIcon, PlusIcon } from "./icons";
import { PillButton } from "./PillButton";

const NAV_LINKS = [
  { href: "/classes", label: "Classes" },
  { href: "/coaches", label: "Coaches" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] border-b border-[rgba(245,245,240,0.12)] bg-[rgba(10,10,11,0.78)] backdrop-blur-md">
      <div className="container-hs flex h-full items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 group"
          aria-label="Heavyset Home"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#c6ff00] text-[#0a0a0a] transition-transform duration-200 group-hover:scale-105">
            <DumbbellIcon size={16} strokeWidth={1.6} />
          </span>
          <span className="font-display text-[20px] leading-none font-extrabold tracking-[-0.03em] text-[#f5f5f0]">
            HEAVYSET
          </span>
          <span className="font-mono text-[13px] leading-none font-medium text-[#c6ff00] -ml-1.5">
            ®
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden min-[810px]:flex items-center gap-8"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] leading-[18px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#f5f5f0]"
                    : "text-[rgba(245,245,240,0.62)] hover:text-[#f5f5f0]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Utility + CTA */}
        <div className="hidden min-[810px]:flex items-center gap-6 shrink-0">
          <span className="hidden min-[1200px]:inline font-mono-label text-[rgba(245,245,240,0.62)]">
            OPEN 24/7 · 3 LOCATIONS
          </span>
          <PillButton href="/contact" variant="volt">
            Start free trial
          </PillButton>
        </div>

        {/* Mobile Menu Trigger (Radix Dialog) */}
        <div className="flex min-[810px]:hidden items-center">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(245,245,240,0.18)] text-[#f5f5f0] hover:bg-[rgba(245,245,240,0.08)] transition-colors cursor-pointer"
              >
                <MenuIcon size={20} strokeWidth={1.6} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-x-0 top-0 z-50 flex flex-col bg-[#0a0a0a] border-b border-[rgba(245,245,240,0.12)] px-5 pt-4 pb-8 shadow-2xl focus:outline-none">
                <div className="flex items-center justify-between h-[40px] mb-6">
                  <Dialog.Title className="inline-flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#c6ff00] text-[#0a0a0a]">
                      <DumbbellIcon size={16} strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-[18px] font-extrabold tracking-[-0.03em] text-[#f5f5f0]">
                      HEAVYSET
                    </span>
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(245,245,240,0.18)] text-[#f5f5f0] cursor-pointer"
                    >
                      <PlusIcon
                        size={20}
                        strokeWidth={1.6}
                        className="rotate-45"
                      />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="sr-only">
                  Site navigation links
                </Dialog.Description>

                <nav className="flex flex-col divide-y divide-[rgba(245,245,240,0.12)]">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="py-4 font-display text-[24px] font-extrabold uppercase tracking-[-0.03em] text-[#f5f5f0] hover:text-[#c6ff00] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 flex flex-col gap-4">
                  <span className="font-mono-label text-[rgba(245,245,240,0.62)]">
                    OPEN 24/7 · 3 LOCATIONS
                  </span>
                  <div onClick={() => setOpen(false)}>
                    <PillButton href="/contact" variant="volt" fullWidth>
                      Start free trial
                    </PillButton>
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
