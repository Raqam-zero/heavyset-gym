"use client";

import { useEffect, useRef, useState } from "react";

interface BlurTextProps {
  text: string;
  className?: string;
  startDelay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Exact word-by-word blur reveal extracted from reference:
 * filter: blur(10px) -> blur(0px), opacity: 0.001 -> 1, y: 48px -> 0,
 * ease: cubic-bezier(0.22, 1, 0.36, 1), stagger: 50ms
 */
export function BlurText({
  text,
  className = "",
  startDelay = 80,
  stagger = 55,
  immediate = false,
}: BlurTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            transitionDelay: `${startDelay + idx * stagger}ms`,
          }}
          className={`inline-block will-change-[transform,opacity,filter] transition-[transform,opacity,filter] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible
              ? "opacity-100 translate-y-0 blur-0"
              : "opacity-0 translate-y-[36px] blur-[10px]"
          } ${idx < words.length - 1 ? "mr-[0.26em]" : ""}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

interface BlurBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Paragraph / block blur-in reveal matching reference:
 * filter: blur(8px) -> blur(0px), opacity: 0.001 -> 1, y: 32px -> 0,
 * duration: 900ms, ease: cubic-bezier(0.22, 1, 0.36, 1)
 */
export function BlurBlock({
  children,
  className = "",
  delay = 120,
  immediate = false,
}: BlurBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`will-change-[transform,opacity,filter] transition-[transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "opacity-100 translate-y-0 blur-0"
          : "opacity-0 translate-y-[28px] blur-[8px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
