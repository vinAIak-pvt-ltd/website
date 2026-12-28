import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PARTNERS, PORTAL_URL, SALES_EMAIL } from "@/lib/config";
import { Nav } from "./nav";
import { Logo } from "./ui";

/** The page's backdrop: a soft glow. */
function Backdrop() {
  return (
    <div aria-hidden className="backdrop-glow pointer-events-none fixed inset-0 -z-10" />
  );
}

/** Every page: the backdrop, the nav, the page, and the footer. */
export function Site({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <Backdrop />
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

const COLUMNS: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: "Product",
    links: [
      { href: PORTAL_URL, label: "Training portal" },
      { href: "/pricing", label: "Pricing" },
      { href: "/#why-vinaiak", label: "Why Vinaiak" },
      { href: "/#how-it-works", label: "How it works" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#solutions", label: "Solutions" },
      { href: "/#customers", label: "Customers" },
      { href: "/#founders", label: "Founders" },
      { href: "/#contact", label: "Contact" },
    ],
  },
  {
    title: "See it live",
    links: PARTNERS.map((partner) => ({ href: partner.url, label: partner.name, external: true })),
  },
];

function Footer() {
  return (
    <footer className="border-t border-ctp-surface0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <Logo className="size-7" />
            <span className="text-[15px] font-semibold tracking-tight text-ctp-bright">
              Vinaiak <span className="font-normal text-ctp-overlay2">AI</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-ctp-overlay2">
            AI assistants, mentors and tailored software for organisations and the people they serve.
          </p>
          <a
            href={`mailto:${SALES_EMAIL}`}
            className="mt-4 inline-block text-sm text-ctp-mauve transition hover:text-ctp-pink"
          >
            {SALES_EMAIL}
          </a>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h3 className="text-[13px] font-medium text-ctp-subtext1">{column.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") ? (
                    <Link
                      href={link.href}
                      className="text-sm text-ctp-overlay2 transition hover:text-ctp-text"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="inline-flex items-center gap-0.5 text-sm text-ctp-overlay2 transition hover:text-ctp-text"
                    >
                      {link.label}
                      {link.external && <ArrowUpRight className="size-3.5" />}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ctp-surface0">
        <p className="mx-auto max-w-6xl px-4 py-6 text-[13px] text-ctp-overlay2 sm:px-6">
          © {new Date().getFullYear()} Vinaiak AI Private Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
