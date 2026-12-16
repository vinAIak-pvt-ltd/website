/** The training portal, where an org signs up, buys credits and trains its assistant. */
export const PORTAL_URL = "https://train.vinaiak.com";

/** Where to ask for a plan of one's own, a custom build, or anything else. */
export const SALES_EMAIL = "vinaiak.ai@gmail.com";

/**
 * The credit packs on sale: the portal backend's `GET /pricing`, which lets vinaiak.com read it
 * from the browser.
 */
export const PRICING_API =
  process.env.NEXT_PUBLIC_PRICING_API ??
  "https://4lw55iclpbzm3p7twzkuotf76y0odhyj.lambda-url.ap-south-1.on.aws/pricing";

/** Where Vinaiak answers visitors today, to see it at work. */
export const PARTNERS = [{ name: "BIT Mesra", url: "https://bitmesra.ac.in/" }];

/** The founders of Vinaiak AI. */
export const FOUNDERS = [
  {
    name: "Suryansh Dey",
    role: "Founder",
    linkedin: "https://linkedin.com/in/suryansh-dey",
  },
  {
    name: "Shreyas Kumar",
    role: "Founder",
    linkedin: "https://www.linkedin.com/in/shreyaskumar10/",
  },
];
