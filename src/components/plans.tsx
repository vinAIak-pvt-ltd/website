"use client";

import clsx from "clsx";
import { ArrowRight, Check, CloudOff, Gift } from "lucide-react";
import { useEffect, useState } from "react";
import { PORTAL_URL, SALES_EMAIL } from "@/lib/config";
import {
  bestValue,
  count,
  fetchPlans,
  per100,
  questions,
  rupees,
  sharedBonus,
  type Plan,
} from "@/lib/pricing";
import { Badge, ButtonLink, buttonClass, Card } from "./ui";

/**
 * The packs on sale. `initial` is what the build read; the browser reads them again, so a price
 * changed since shows. If that fails, what the build read stays.
 */
export function Plans({ initial }: { initial: Plan[] | null }) {
  const [plans, setPlans] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    fetchPlans().then(
      (plans) => {
        if (!current) return;
        setPlans(plans);
        setError(null);
      },
      (e: unknown) => {
        if (current) setError(e instanceof Error ? e.message : String(e));
      },
    );
    return () => {
      current = false;
    };
  }, [attempt]);

  if (!plans) {
    if (error) {
      return (
        <Card className="flex flex-col items-center px-6 py-14 text-center">
          <CloudOff className="size-6 text-ctp-overlay2" />
          <h3 className="mt-4 text-lg font-medium text-ctp-bright">Couldn&apos;t load the prices</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-ctp-subtext1">
            {error} Try again, or write to{" "}
            <a href={`mailto:${SALES_EMAIL}`} className="text-ctp-mauve hover:text-ctp-pink">
              {SALES_EMAIL}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setAttempt(attempt + 1);
            }}
            className={buttonClass({ className: "mt-6" })}
          >
            Try again
          </button>
        </Card>
      );
    }
    return (
      <div className="grid gap-4 md:grid-cols-3" aria-busy="true" aria-label="Loading the prices">
        {[0, 1, 2].map((i) => (
          <Card key={i} className="h-[26rem] animate-pulse p-7">
            <div className="h-3 w-20 rounded-full bg-ctp-surface0" />
            <div className="mt-6 h-10 w-32 rounded-xl bg-ctp-surface0" />
            <div className="mt-3 h-3 w-24 rounded-full bg-ctp-surface0" />
          </Card>
        ))}
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <Card className="px-6 py-14 text-center text-sm text-ctp-subtext1">
        No packs are on sale right now.{" "}
        <a href={`mailto:${SALES_EMAIL}`} className="text-ctp-mauve hover:text-ctp-pink">
          Write to us
        </a>{" "}
        for a plan.
      </Card>
    );
  }

  const best = bestValue(plans);
  const shared = sharedBonus(plans);
  return (
    <>
      {shared !== null && shared > 0 && <Bonus credits={shared} />}
      <div
        className={clsx(
          "grid gap-4",
          plans.length === 2 && "md:grid-cols-2",
          plans.length >= 3 && "md:grid-cols-3",
        )}
      >
        {plans.map((plan) => (
          <PlanCard
            key={plan.plan_id}
            plan={plan}
            best={plan.plan_id === best}
            ownBonus={shared === null}
          />
        ))}
      </div>
    </>
  );
}

/** The bonus every pack comes with, said once above them. */
function Bonus({ credits }: { credits: number }) {
  return (
    <div className="mb-6 flex justify-center">
      <p className="inline-flex items-start gap-2.5 rounded-2xl border border-ctp-green/25 bg-ctp-green/10 px-4 py-2.5 text-sm leading-6 text-ctp-text">
        <Gift className="mt-1 size-4 shrink-0 text-ctp-green" />
        <span>
          <strong className="font-medium text-ctp-green">
            +{count(credits)} bonus credits
          </strong>{" "}
          on first purchase
        </span>
      </p>
    </div>
  );
}

/** `ownBonus`: whether the card says its bonus itself, as the packs' bonuses differ. */
function PlanCard({ plan, best, ownBonus }: { plan: Plan; best: boolean; ownBonus: boolean }) {
  return (
    <Card
      className={clsx(
        "relative flex flex-col p-7",
        best && "border-ctp-mauve/50! shadow-[0_30px_90px_-30px]! shadow-ctp-mauve/40!",
      )}
    >
      {best && (
        <div
          aria-hidden
          className="absolute inset-x-8 -top-px h-px bg-linear-to-r from-transparent via-ctp-mauve to-transparent"
        />
      )}
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[13px] font-medium tracking-wide text-ctp-mauve uppercase">
          {plan.name}
        </h3>
        {best && <Badge tone="mauve">Best value</Badge>}
      </div>
      <div className="mt-5 font-serif text-5xl text-ctp-bright">{rupees(plan.price_paise)}</div>
      <div className="mt-2 text-sm text-ctp-subtext1">{count(plan.credits)} credits</div>
      <div className="mt-1 text-sm text-ctp-pink">
        About {count(questions(plan.credits))} questions answered
      </div>
      <div className="mt-1 text-[13px] text-ctp-overlay2">{per100(plan)} per 100 credits</div>

      <ul className="mt-7 flex-1 space-y-3 border-t border-ctp-surface1/70 pt-6 text-sm">
        {ownBonus && plan.bonus > 0 && (
          <li className="flex gap-3 text-ctp-green">
            <Gift className="mt-0.5 size-4 shrink-0" />
            <span>
              + {count(plan.bonus)} bonus credits when you create a new organisation with it
            </span>
          </li>
        )}
        {plan.details.map((line) => (
          <li key={line} className="flex gap-3 text-ctp-subtext1">
            <Check className="mt-0.5 size-4 shrink-0 text-ctp-mauve" />
            <span>{line}</span>
          </li>
        ))}
        <li className="flex gap-3 text-ctp-subtext1">
          <Check className="mt-0.5 size-4 shrink-0 text-ctp-mauve" />
          <span>Credits carry over, and add to what you have left</span>
        </li>
      </ul>

      <ButtonLink
        href={PORTAL_URL}
        variant={best ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        Get started
        <ArrowRight className="size-4" />
      </ButtonLink>
    </Card>
  );
}
