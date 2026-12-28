"use client";

import { useEffect, useRef, useState } from "react";

interface LetsGoCursorZoneProps {
  children: React.ReactNode;
}

/**
 * Exact 96x96 acid-lime circular "LET'S GO" cursor follower from the reference site.
 * Active from the Hero section down until the "Pick your poison" Programs section.
 */
export function LetsGoCursorZone({ children }: LetsGoCursorZoneProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [overInteractive, setOverInteractive] = useState(false);

  const target = useRef({ x: -200, y: -200 });
  const current = useRef({ x: -200, y: -200 });
  const hasMoved = useRef(false);

  useEffect(() => {
    // Skip on coarse-pointer (touch) devices
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    let rafId = 0;

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.18;
      current.current.y += (target.current.y - current.current.y) * 0.18;
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${current.current.x - 48}px, ${current.current.y - 48}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!hasMoved.current) {
        current.current.x = e.clientX;
        current.current.y = e.clientY;
        hasMoved.current = true;
      }

      const zone = zoneRef.current;
      if (!zone) return;
      const rect = zone.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= Math.max(72, rect.top) &&
        e.clientY <= rect.bottom;

      setActive(inside);

      if (inside && e.target instanceof Element) {
        const interactive = Boolean(
          e.target.closest("a, button, input, textarea, select, [role='button']")
        );
        setOverInteractive(interactive);
      } else {
        setOverInteractive(false);
      }
    };

    const handleLeave = () => {
      setActive(false);
      setOverInteractive(false);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const visible = active && !overInteractive;

  return (
    <div
      ref={zoneRef}
      className={`relative ${visible ? "[&_*]:!cursor-none !cursor-none" : ""}`}
    >
      {children}

      {/* Floating 96x96 Acid-Lime Cursor Circle */}
      <div
        ref={badgeRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] hidden min-[810px]:flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#c6ff00] shadow-[0_12px_32px_rgba(0,0,0,0.4)] will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <span
          className="font-display text-[13px] leading-none font-extrabold tracking-[-0.02em] text-[#0a0a0a] text-center whitespace-nowrap select-none"
          style={{
            transform: visible ? "scale(1)" : "scale(0.65)",
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          LET&apos;S GO
        </span>
      </div>
    </div>
  );
}
