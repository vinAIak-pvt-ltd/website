"use client";

import clsx from "clsx";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PORTAL_URL } from "@/lib/config";
import { ButtonLink, Logo } from "./ui";

const LINKS = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/#why-vinaiak", label: "Why Vinaiak" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#customers", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ctp-surface0 bg-ctp-crust/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" onClick={close} className="flex items-center gap-2.5">
          <Logo className="size-7" />
          <span className="text-[15px] font-semibold tracking-tight text-ctp-bright">
            Vinaiak <span className="font-normal text-ctp-overlay2">AI</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "rounded-full px-3 py-1.5 text-sm transition",
                pathname === link.href
                  ? "bg-ctp-surface0 text-ctp-text"
                  : "text-ctp-subtext1 hover:text-ctp-text",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={PORTAL_URL} variant="ghost" size="sm">
              Sign in
            </ButtonLink>
          </div>
          <ButtonLink href={PORTAL_URL} variant="primary" size="sm">
            Get started
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close the menu" : "Open the menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-full p-2 text-ctp-subtext1 transition hover:bg-ctp-surface0 hover:text-ctp-text lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="animate-rise border-t border-ctp-surface0 px-4 pt-2 pb-4 lg:hidden"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className={clsx(
                "block rounded-xl px-3 py-2.5 text-[15px] transition",
                pathname === link.href
                  ? "bg-ctp-surface0 text-ctp-text"
                  : "text-ctp-subtext1 hover:bg-ctp-surface0/60",
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PORTAL_URL}
            className="block rounded-xl px-3 py-2.5 text-[15px] text-ctp-subtext1 transition hover:bg-ctp-surface0/60 sm:hidden"
          >
            Sign in
          </a>
        </nav>
      )}
    </header>
  );
}
