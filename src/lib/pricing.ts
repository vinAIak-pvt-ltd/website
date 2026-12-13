import { PRICING_API } from "./config";

/** A credit pack, as `GET /pricing` sells it. */
export type Plan = {
  plan_id: string;
  name: string;
  /** What it costs, in paise. */
  price_paise: number;
  /** What it adds to the org's credits. */
  credits: number;
  /** Credits it adds besides when it's the pack a new org is created with. */
  bonus: number;
  /** Lines listed under it. */
  details: string[];
};

/** The packs on sale, in their order. */
export async function fetchPlans(init?: RequestInit): Promise<Plan[]> {
  const response = await fetch(PRICING_API, init);
  if (!response.ok) throw new Error(`The prices didn't load (HTTP ${response.status}).`);
  const plans: unknown = await response.json();
  if (!Array.isArray(plans)) throw new Error("The prices came back in a shape we didn't expect.");
  return plans as Plan[];
}

/** `paise` as rupees: ₹999, or ₹99.50. */
export function rupees(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
  }).format(paise / 100);
}

/** A count for reading: 1,000. */
export function count(n: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(n);
}

/** What 100 of the plan's credits cost, to the rupee. */
export function per100(plan: Plan): string {
  return rupees(Math.round(plan.price_paise / plan.credits) * 100);
}

/** What an answer costs on average, in credits. */
export const CREDITS_PER_ANSWER = 0.15;

/** About how many questions `credits` answer. */
export function questions(credits: number): number {
  return Math.round(credits / CREDITS_PER_ANSWER);
}

/** The bonus every plan comes with, when they all come with the same one; null when they differ. */
export function sharedBonus(plans: Plan[]): number | null {
  const [first, ...rest] = plans;
  return first && rest.every((plan) => plan.bonus === first.bonus) ? first.bonus : null;
}

/** The plan whose credits cost least, when there's a choice to make. */
export function bestValue(plans: Plan[]): string | null {
  if (plans.length < 2) return null;
  const rate = (plan: Plan) => plan.price_paise / plan.credits;
  return plans.reduce((best, plan) => (rate(plan) < rate(best) ? plan : best)).plan_id;
}
