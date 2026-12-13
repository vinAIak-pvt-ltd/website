import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  ChevronDown,
  Crown,
  Globe,
  MessageSquareText,
  RefreshCw,
  Server,
  FileSearch,
  Clock,
} from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plans } from "@/components/plans";
import { ButtonLink, Card, Eyebrow, IconTile, SectionHeading } from "@/components/ui";
import { PARTNERS, PORTAL_URL, SALES_EMAIL } from "@/lib/config";
import { CREDITS_PER_ANSWER, fetchPlans, type Plan } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Credit packs for your Vinaiak AI assistant. Pay once, use as you go: no subscription, and credits carry over.",
  alternates: { canonical: "/pricing" },
};

/** The packs as the build reads them, for the first paint; none if it couldn't. */
async function packs(): Promise<Plan[] | null> {
  try {
    return await fetchPlans({ cache: "force-cache" });
  } catch {
    return null;
  }
}

export default async function PricingPage() {
  const initial = await packs();
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24">
        <Eyebrow className="animate-rise">Pricing</Eyebrow>
        <h1 className="animate-rise mx-auto mt-6 max-w-3xl font-serif text-5xl leading-[1.05] text-white sm:text-7xl">
          Pay only for what your assistant <em className="text-violet-300">uses</em>.
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-xl text-[17px] leading-8 text-zinc-400">
          Buy a pack of credits once, and spend them as your assistant works. No subscription,
          nothing to cancel, and what you don&apos;t use carries over.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <Plans initial={initial} />
        <p className="mt-5 text-center text-[13px] text-zinc-500">
          An answer uses {CREDITS_PER_ANSWER} credits on average. Prices in Indian rupees.
          Payments are handled by Razorpay.
        </p>
      </section>

      <PremiumPartner />
      <WhatCreditsPayFor />
      <Questions />
    </>
  );
}

function PremiumPartner() {
  const partner = PARTNERS[0];
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <Card className="relative overflow-hidden p-8 sm:p-10">
        <div aria-hidden className="section-glow absolute inset-0 -z-10" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-5">
            <IconTile size="size-12">
              <Crown className="size-5" />
            </IconTile>
            <div>
              <h2 className="font-serif text-3xl text-white">Premium partner</h2>
              <p className="mt-2 max-w-xl text-[15px] leading-7 text-zinc-400">
                A plan of your own, set up and managed by us, for institutions that want more than
                a pack.
                {partner && (
                  <>
                    {" "}
                    See it live at{" "}
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-zinc-200 underline decoration-white/20 underline-offset-4 transition hover:text-white"
                    >
                      {partner.name}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                    , our premium partner.
                  </>
                )}
              </p>
            </div>
          </div>
          <ButtonLink href={`mailto:${SALES_EMAIL}`} size="lg" className="self-start lg:self-auto">
            Contact sales
          </ButtonLink>
        </div>
      </Card>
    </section>
  );
}

const PAID = [
  {
    icon: MessageSquareText,
    title: "Answers",
    body: "Each question a visitor asks your assistant, and each document it reads or file it makes to answer.",
  },
  {
    icon: FileSearch,
    title: "Learning what you save",
    body: "Reading the pages you save, with the images and PDFs in them.",
  },
  {
    icon: RefreshCw,
    title: "Keeping up",
    body: "Re-reading a watched page when it changes on the web.",
  },
];

const INCLUDED = [
  { icon: Server, title: "Hosting the portal and the chatbot" },
  { icon: Globe, title: "Importing pages from the web" },
  { icon: Clock, title: "Watchers that check your pages every half hour" },
  { icon: Ban, title: "No subscription, setup fee or contract" },
];

function WhatCreditsPayFor() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Credits"
        title={
          <>
            What your credits <em className="text-violet-300">pay for</em>
          </>
        }
      >
        Credits pay for the AI&apos;s work, and only that. Your portal shows what every answer and
        save cost, as it happens.
      </SectionHeading>
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-7">
          <h3 className="text-[13px] font-medium tracking-wide text-violet-300 uppercase">
            Spends credits
          </h3>
          <ul className="mt-6 space-y-6">
            {PAID.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <IconTile>
                  <Icon className="size-5" />
                </IconTile>
                <div>
                  <div className="font-medium text-zinc-100">{title}</div>
                  <p className="mt-1 text-sm leading-6 text-zinc-400">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-7">
          <h3 className="text-[13px] font-medium tracking-wide text-emerald-300 uppercase">
            Included, at no cost
          </h3>
          <ul className="mt-6 space-y-4">
            {INCLUDED.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-4 text-sm text-zinc-300">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20">
                  <Icon className="size-5" />
                </div>
                {title}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
}

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "How do I buy a pack?",
    a: (
      <>
        Sign in to the{" "}
        <a href={PORTAL_URL} className="text-violet-300 hover:text-violet-200">
          training portal
        </a>{" "}
        with Google and create your organisation. Its packs are right there, and your assistant is
        live the moment you pay. Already running one? Buy more from its Billing tab.
      </>
    ),
  },
  {
    q: "Do credits expire?",
    a: "No. Credits carry over, and every pack you buy is added to what you have left. Buying a bigger pack is all an upgrade takes.",
  },
  {
    q: "What are bonus credits?",
    a: "A pack you create a new organisation with comes with bonus credits on top of its own. Packs bought later add their credits alone.",
  },
  {
    q: "What happens when my credits run out?",
    a: "Your assistant and your saves pause until you add more. We email your admins when a fifth of your credits is left, and again when they run out.",
  },
  {
    q: "How do I see what I spend?",
    a: "Your portal's Billing tab shows the credits you have left and what you used today, this week and this month. Logs and Activity show what each answer and each save cost.",
  },
  {
    q: "Can we get a plan of our own?",
    a: (
      <>
        Yes: premium partners get a plan of their own, set up and managed by us.{" "}
        <a href={`mailto:${SALES_EMAIL}`} className="text-violet-300 hover:text-violet-200">
          Write to sales
        </a>{" "}
        and tell us what you need.
      </>
    ),
  },
];

function Questions() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
      <SectionHeading
        eyebrow="Questions"
        title={
          <>
            Good to <em className="text-violet-300">know</em>
          </>
        }
      />
      <div className="mt-12 divide-y divide-white/[0.06] rounded-3xl border border-white/[0.08] bg-zinc-900/60 backdrop-blur-xl">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-zinc-100">
              {q}
              <ChevronDown className="size-4 shrink-0 text-zinc-500 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <ButtonLink href={PORTAL_URL} variant="primary" size="lg">
          Get started
          <ArrowRight className="size-4" />
        </ButtonLink>
        <ButtonLink href="/#contact" size="lg">
          Talk to us
        </ButtonLink>
      </div>
    </section>
  );
}
