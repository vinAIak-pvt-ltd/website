import clsx from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-ctp-mauve text-ctp-crust shadow-[0_10px_30px_-10px] shadow-ctp-mauve/50 hover:bg-ctp-pink hover:shadow-ctp-pink/50",
  secondary:
    "bg-ctp-surface0 text-ctp-text ring-1 ring-inset ring-ctp-surface1 hover:bg-ctp-surface1 hover:ring-ctp-surface2",
  ghost: "text-ctp-subtext1 hover:bg-ctp-surface0 hover:text-ctp-text",
};

export function buttonClass({
  variant = "secondary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return clsx(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium transition outline-none select-none",
    "focus-visible:ring-2 focus-visible:ring-ctp-mauve/70 disabled:cursor-not-allowed disabled:opacity-50",
    size === "sm" && "h-8 px-3 text-[13px]",
    size === "md" && "h-10 px-4 text-sm",
    size === "lg" && "h-12 px-6 text-[15px]",
    variants[variant],
    className,
  );
}

/**
 * A link that looks like a button. One to another site opens in a new tab, except the portal,
 * where a visitor goes on to sign up.
 */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  newTab = false,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  newTab?: boolean;
}) {
  const style = buttonClass({ variant, size, className });
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={style} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={style}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={clsx(
        "isolate rounded-3xl border border-ctp-surface1/70 bg-ctp-base shadow-[0_30px_80px_-40px] shadow-black",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  tone = "surface",
  children,
}: {
  tone?: "surface" | "mauve" | "green" | "sky";
  children: ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        tone === "surface" && "bg-ctp-surface0 text-ctp-subtext1 ring-ctp-surface1",
        tone === "mauve" && "bg-ctp-mauve/10 text-ctp-mauve ring-ctp-mauve/25",
        tone === "green" && "bg-ctp-green/10 text-ctp-green ring-ctp-green/25",
        tone === "sky" && "bg-ctp-sky/10 text-ctp-sky ring-ctp-sky/25",
      )}
    >
      {children}
    </span>
  );
}

/** The small pill above a page's or a section's title. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-full border border-ctp-mauve/30 bg-ctp-mauve/10 px-3 py-1 text-[12px] font-medium tracking-wide text-ctp-mauve uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A section's eyebrow, title and lead, centred above what it introduces. */
export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-ctp-bright sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-[16px] leading-7 text-ctp-subtext1">{children}</p>}
    </div>
  );
}

export type Accent = "mauve" | "pink" | "red" | "peach" | "yellow" | "green" | "teal" | "blue";

const accents: Record<Accent, string> = {
  mauve: "text-ctp-mauve",
  pink: "text-ctp-pink",
  red: "text-ctp-red",
  peach: "text-ctp-peach",
  yellow: "text-ctp-yellow",
  green: "text-ctp-green",
  teal: "text-ctp-teal",
  blue: "text-ctp-blue",
};

/** An icon in a tile tinted with its `accent`, `size` across. */
export function IconTile({
  children,
  accent = "mauve",
  size = "size-10",
}: {
  children: ReactNode;
  accent?: Accent;
  size?: string;
}) {
  return (
    <div
      className={clsx(
        "grid shrink-0 place-items-center rounded-xl bg-current/15 ring-1 ring-current/30",
        accents[accent],
        size,
      )}
    >
      {children}
    </div>
  );
}

/** Vinaiak's logo, beside its name wherever it shows, so it's decorative. */
export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static site
    <img src="/vinaiak.png" alt="" aria-hidden className={clsx("object-contain", className)} />
  );
}
