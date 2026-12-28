import Link from "next/link";
import { ArrowUpRightIcon } from "./icons";

export type PillVariant = "volt" | "outline-dark" | "orange" | "dark" | "bone";

interface PillButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: PillVariant;
  className?: string;
  type?: "button" | "submit";
  fullWidth?: boolean;
}

const variantClasses: Record<
  PillVariant,
  { container: string; circle: string; arrow: string }
> = {
  volt: {
    container:
      "bg-[#c6ff00] text-[#0a0a0a] hover:bg-[#d2ff33] border border-transparent",
    circle: "bg-[#0a0a0a] text-[#c6ff00]",
    arrow: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  },
  "outline-dark": {
    container:
      "bg-transparent text-[#f5f5f0] border border-[rgba(245,245,240,0.18)] hover:border-[rgba(245,245,240,0.45)] hover:bg-[rgba(245,245,240,0.06)]",
    circle: "bg-[#f5f5f0] text-[#0a0a0a]",
    arrow: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  },
  orange: {
    container:
      "bg-[#ff4f1a] text-[#0a0a0a] hover:bg-[#ff6433] border border-transparent",
    circle: "bg-[#0a0a0a] text-[#ff4f1a]",
    arrow: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  },
  dark: {
    container:
      "bg-[#0a0a0a] text-[#f5f5f0] hover:bg-[#1a1a1a] border border-transparent",
    circle: "bg-[#c6ff00] text-[#0a0a0a]",
    arrow: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  },
  bone: {
    container:
      "bg-[#f5f5f0] text-[#0a0a0a] hover:bg-white border border-transparent",
    circle: "bg-[#0a0a0a] text-[#f5f5f0]",
    arrow: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  },
};

export function PillButton({
  href,
  onClick,
  children,
  variant = "volt",
  className = "",
  type = "button",
  fullWidth = false,
}: PillButtonProps) {
  const styles = variantClasses[variant];
  const baseClass = `group inline-flex items-center justify-between gap-3 rounded-full pl-5 pr-2 py-2 text-[15px] leading-[18px] font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer select-none ${
    fullWidth ? "w-full" : ""
  } ${styles.container} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${styles.circle}`}
      >
        <ArrowUpRightIcon
          size={15}
          strokeWidth={1.8}
          className={`transition-transform duration-200 ${styles.arrow}`}
        />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
}
