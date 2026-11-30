import clsx from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-linear-to-b from-violet-500 to-violet-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_30px_-10px_rgb(139_92_246/0.7)] hover:from-violet-400 hover:to-violet-500",
  secondary:
    "bg-white/[0.06] text-zinc-100 ring-1 ring-inset ring-white/10 hover:bg-white/[0.1] hover:ring-white/20",
  ghost: "text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100",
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
    "focus-visible:ring-2 focus-visible:ring-violet-400/70 disabled:cursor-not-allowed disabled:opacity-50",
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
        "rounded-3xl border border-white/[0.08] bg-zinc-900/60 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.8)] backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  tone = "zinc",
  children,
}: {
  tone?: "zinc" | "violet" | "emerald" | "sky";
  children: ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        tone === "zinc" && "bg-white/5 text-zinc-300 ring-white/10",
        tone === "violet" && "bg-violet-500/10 text-violet-300 ring-violet-400/25",
        tone === "emerald" && "bg-emerald-500/10 text-emerald-300 ring-emerald-400/25",
        tone === "sky" && "bg-sky-500/10 text-sky-300 ring-sky-400/25",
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
        "inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] font-medium tracking-wide text-zinc-400 uppercase",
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
      <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-white sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-[16px] leading-7 text-zinc-400">{children}</p>}
    </div>
  );
}

/** An icon in its violet tile, `size` across. */
export function IconTile({ children, size = "size-10" }: { children: ReactNode; size?: string }) {
  return (
    <div
      className={clsx(
        "grid shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-300 ring-1 ring-violet-400/20",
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
