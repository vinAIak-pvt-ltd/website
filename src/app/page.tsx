import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Code2,
  FilePlus2,
  FileX2,
  FolderTree,
  Globe,
  GraduationCap,
  History,
  IndianRupee,
  Landmark,
  Mail,
  MessageCircleQuestion,
  MessagesSquare,
  Quote,
  RefreshCw,
  ScanText,
  ScrollText,
  ShieldCheck,
  TextAlignStart,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { ChatPreview, FilePreview } from "@/components/chat-preview";
import { ContactForm } from "@/components/contact-form";
import { Badge, ButtonLink, Card, Eyebrow, IconTile, SectionHeading } from "@/components/ui";
import { FOUNDERS, PARTNERS, PORTAL_URL, SALES_EMAIL } from "@/lib/config";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <WhyVinaiak />
      <HowItWorks />
      <Customers />
      <Founders />
      <GetStarted />
      <Contact />
    </>
  );
}

function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 ${className ?? ""}`}>
      {children}
    </section>
  );
}

function Hero() {
  const partner = PARTNERS[0];
  return (
    <Section className="grid items-center gap-16 pt-16 pb-16 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:pt-28">
      <div className="text-center lg:text-left">
        <Eyebrow className="animate-rise">Vinaiak AI · Solutions for enterprises</Eyebrow>
        <h1 className="animate-rise mt-6 font-serif text-5xl leading-[1.05] text-ctp-bright sm:text-7xl">
          An assistant that <em className="text-ctp-mauve">keeps up</em> with your website.
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-xl text-[17px] leading-8 text-ctp-subtext1 lg:mx-0">
          New notices, revised dates, old rules still online. Vinaiak&apos;s assistant follows your
          website as it changes, tells what&apos;s current from what&apos;s stale, and answers the
          people you serve from the latest version. We also build AI mentors for students, and
          software made for what you need.
        </p>
        <div className="animate-rise mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
          <ButtonLink href={PORTAL_URL} variant="primary" size="lg">
            Get started
            <ArrowRight className="size-4" />
          </ButtonLink>
          <ButtonLink href="/#contact" size="lg">
            Talk to us
          </ButtonLink>
        </div>
        {partner && (
          <p className="animate-rise mt-6 text-sm text-ctp-overlay2">
            See it live at{" "}
            <a
              href={partner.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-ctp-subtext1 underline decoration-ctp-surface2 underline-offset-4 transition hover:text-ctp-text"
            >
              {partner.name}
              <ArrowUpRight className="size-3.5" />
            </a>
            , our premium partner.
          </p>
        )}
      </div>
      <div className="animate-float">
        <ChatPreview />
      </div>
    </Section>
  );
}

const SOLUTIONS = [
  {
    icon: MessagesSquare,
    accent: "mauve",
    title: "AI assistants for your website",
    body: "A chatbot on your website that answers your visitors and staff around the clock, from your pages and documents as they are today, hands them the files they ask for, and takes routine questions off your team's desk.",
    cta: { href: PORTAL_URL, label: "Get started" },
  },
  {
    icon: GraduationCap,
    accent: "blue",
    title: "AI mentors for students",
    body: "Personalised help for every student: tutoring, homework help and career guidance, shaped to how each one learns.",
    cta: { href: "/#contact", label: "Meet the mentor" },
  },
  {
    icon: Code2,
    accent: "peach",
    title: "AI software, made for you",
    body: "From custom chatbots to learning tools and automated admin work, we build AI around your organisation's own needs.",
    cta: { href: "/#contact", label: "Get a quote" },
  },
] as const;

function Solutions() {
  return (
    <Section id="solutions" className="py-20">
      <SectionHeading
        eyebrow="Solutions"
        title={
          <>
            AI that works for your <em className="text-ctp-mauve">whole</em> organisation
          </>
        }
      >
        Better answers for visitors, more time for your team, and for schools, a mentor for every
        student.
      </SectionHeading>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {SOLUTIONS.map(({ icon: Icon, accent, title, body, cta }) => (
          <Card key={title} className="flex flex-col p-7">
            <IconTile accent={accent}>
              <Icon className="size-5" />
            </IconTile>
            <h3 className="mt-6 text-lg font-medium text-ctp-bright">{title}</h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-ctp-subtext1">{body}</p>
            <a
              href={cta.href}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ctp-mauve transition hover:text-ctp-pink"
            >
              {cta.label}
              <ArrowRight className="size-3.5" />
            </a>
          </Card>
        ))}
      </div>
    </Section>
  );
}

const STRENGTHS = [
  {
    icon: BadgeCheck,
    accent: "green",
    title: "Accurate",
    body: "Exact figures, dates and names from your own documents, for the plan, place or year asked about, with the source to check. It doesn't guess: what it can't find, it says so, and tells you what to add.",
  },
  {
    icon: TextAlignStart,
    accent: "teal",
    title: "Concise",
    body: "The answer comes first: the fee, the date, the step. Then only what's needed to act on it, in a few lines. When it depends on the plan or the year, it asks which, with replies to tap.",
  },
  {
    icon: Zap,
    accent: "yellow",
    title: "Fast",
    body: "The reply appears as it's written, so visitors start reading in moments, at any hour. While it works, it shows what it's reading.",
  },
] as const;

/** How it keeps up with a website, and what it does with what's out of date. */
const CHANGES = [
  {
    icon: FilePlus2,
    color: "text-ctp-green",
    title: "What's new comes in",
    body: "Point it at your notices page once. Each new notice is then read and filed on its own, scanned PDFs too.",
  },
  {
    icon: FileX2,
    color: "text-ctp-red",
    title: "What's gone goes out",
    body: "When a page you watch is edited, it's read again. When a notice is taken off the list, it's gone from the answers too.",
  },
  {
    icon: History,
    color: "text-ctp-yellow",
    title: "What's stale gets caught",
    body: "Old notices often stay online beside their revisions. It looks at when each was updated, answers from the latest, and says which one it used.",
  },
];

/** What organisations run into with other chatbots, and Vinaiak handles. */
const EDGES = [
  {
    icon: Landmark,
    accent: "blue",
    title: "Every department, not just one",
    body: "Someone at a desk knows their own office's part. Vinaiak answers from the notices, rules and fee tables of them all, and walks people through processes that span several.",
  },
  {
    icon: ScanText,
    accent: "pink",
    title: "Scans and tables, read right",
    body: "Notices and forms are often scanned, and prices come in tables. Each PDF page is read as it looks, so a scanned circular or a price table answers as well as a web page.",
  },
  {
    icon: IndianRupee,
    accent: "green",
    title: "Pay as you go, in rupees",
    body: "No subscription and no sales call. Buy a pack, go live the moment you pay, and keep the credits you don't use.",
  },
] as const;

function WhyVinaiak() {
  return (
    <Section id="why-vinaiak" className="py-20">
      <SectionHeading
        eyebrow="Why Vinaiak"
        title={
          <>
            Up to date, <em className="text-ctp-mauve">to the point</em>, and fast
          </>
        }
      >
        Visitors want today&apos;s price, the new date or the form, not an essay. Vinaiak gets it
        right, keeps it short, and answers in moments, even when the answer is in a scanned notice
        or deep in a PDF.
      </SectionHeading>
      <Card className="relative mt-14 overflow-hidden p-6 sm:p-10">
        <div aria-hidden className="section-glow absolute inset-0 -z-10" />
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
          <IconTile size="size-12">
            <RefreshCw className="size-5" />
          </IconTile>
          <div>
            <h3 className="font-serif text-3xl text-ctp-bright sm:text-4xl">
              When your website changes, the answers change too
            </h3>
            <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ctp-subtext1">
              A chatbot trained once is out of date by your next notice. Vinaiak watches the pages
              you choose, checking them in turn every half hour, with nothing for your team to
              upload again. Checking is free: you pay only to read what changed.
            </p>
          </div>
        </div>
        <ul className="mt-8 grid gap-6 border-t border-ctp-surface1/70 pt-8 md:grid-cols-3 md:gap-8">
          {CHANGES.map(({ icon: Icon, color, title, body }) => (
            <li key={title}>
              <div className="flex items-center gap-2.5 font-medium text-ctp-bright">
                <Icon className={`size-[18px] shrink-0 ${color}`} />
                {title}
              </div>
              <p className="mt-2 text-sm leading-6 text-ctp-subtext1">{body}</p>
            </li>
          ))}
        </ul>
      </Card>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card className="relative flex flex-col overflow-hidden p-6 sm:p-10">
          <div aria-hidden className="section-glow absolute inset-0 -z-10" />
          <div>
            <Badge tone="mauve">New</Badge>
          </div>
          <h3 className="mt-6 font-serif text-3xl text-ctp-bright sm:text-4xl">Works with your files</h3>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-ctp-subtext1">
            When the answer is on page 212 of a 300-page PDF, it finds that page and reads it as it
            looks, tables and scans included. It adds up figures across a spreadsheet, reads the
            photo a visitor sends, and makes the files they ask for: the price list as a
            spreadsheet, or a form filled in with their details, ready to sign.
          </p>
          <div className="mt-8 flex flex-1 items-end">
            <FilePreview />
          </div>
        </Card>
        <div className="grid gap-4">
          {STRENGTHS.map(({ icon: Icon, accent, title, body }) => (
            <Card key={title} className="flex gap-5 p-7">
              <IconTile accent={accent}>
                <Icon className="size-5" />
              </IconTile>
              <div>
                <h3 className="text-lg font-medium text-ctp-bright">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ctp-subtext1">{body}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {EDGES.map(({ icon: Icon, accent, title, body }) => (
          <Card key={title} className="p-7">
            <IconTile accent={accent}>
              <Icon className="size-5" />
            </IconTile>
            <h3 className="mt-5 text-lg font-medium text-ctp-bright">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-ctp-subtext1">{body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

const STEPS = [
  {
    title: "Create your organisation",
    color: "text-ctp-mauve",
    body: "Sign in to the training portal with Google and name your organisation. Pick a credit pack and it's live the moment you pay.",
  },
  {
    title: "Teach it what you know",
    color: "text-ctp-pink",
    body: "Write pages, or import them from your website and have them watched for changes. PDFs and images in them are read too. File them under topics, the way your people look for them.",
  },
  {
    title: "Put it on your site",
    color: "text-ctp-peach",
    body: "One line of code adds the chatbot to any site. It answers visitors from your pages and shows where each answer came from.",
  },
];

const FEATURES = [
  {
    icon: Globe,
    accent: "blue",
    title: "Import from the web",
    body: "Bring in any public page as editable text, with the images and PDFs in it read too, then file it under the right topic.",
  },
  {
    icon: Quote,
    accent: "pink",
    title: "Answers with sources",
    body: "Answers cite the pages they came from, so visitors can check them for themselves.",
  },
  {
    icon: MessageCircleQuestion,
    accent: "yellow",
    title: "Learns what's missing",
    body: "Questions it couldn't answer come back to you, so you know exactly what to add next.",
  },
  {
    icon: ScrollText,
    accent: "peach",
    title: "Every conversation on record",
    body: "Logs show each question and its answer, and Activity each change to your pages, all with what they cost.",
  },
  {
    icon: ShieldCheck,
    accent: "green",
    title: "Only on your sites",
    body: "It answers only on the websites you allow, and checks that each visitor isn't a bot, so no one else spends your credits.",
  },
  {
    icon: Bot,
    accent: "mauve",
    title: "Trained by an AI agent, if you like",
    body: "Give an AI agent an API key, and it can write and organise your pages for you.",
  },
] as const;

function HowItWorks() {
  return (
    <Section id="how-it-works" className="py-20">
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            From your pages to your website, in <em className="text-ctp-mauve">three steps</em>
          </>
        }
      >
        You teach it in the training portal. It reads what you save at once, and answers from it.
      </SectionHeading>
      <ol className="mt-14 grid gap-4 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <Card className="h-full p-7">
              <div className={`font-serif text-5xl ${step.color}`}>{i + 1}</div>
              <h3 className="mt-4 text-lg font-medium text-ctp-bright">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ctp-subtext1">{step.body}</p>
            </Card>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, accent, title, body }) => (
          <div
            key={title}
            className="flex gap-4 rounded-3xl border border-ctp-surface0 bg-ctp-mantle p-6"
          >
            <IconTile accent={accent}>
              <Icon className="size-5" />
            </IconTile>
            <div>
              <h3 className="font-medium text-ctp-bright">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-ctp-subtext1">{body}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <ButtonLink href={PORTAL_URL} variant="ghost">
          <FolderTree className="size-4" />
          Open the training portal
          <ArrowRight className="size-4" />
        </ButtonLink>
      </div>
    </Section>
  );
}

function Customers() {
  const partner = PARTNERS[0];
  return (
    <Section id="customers" className="py-20">
      <SectionHeading
        eyebrow="Customers"
        title={
          <>
            Already at work, <em className="text-ctp-mauve">in production</em>
          </>
        }
      />
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card className="relative flex flex-col overflow-hidden p-8 sm:p-10">
          <div aria-hidden className="section-glow absolute inset-0 -z-10" />
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="mauve">Premium partner</Badge>
            <Badge>AI assistant</Badge>
          </div>
          <h3 className="mt-6 font-serif text-3xl text-ctp-bright sm:text-4xl">
            Birla Institute of Technology, Mesra
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-ctp-subtext1">
            Our AI assistant streamlined communication between students, parents and the
            administration, with faster responses and improved satisfaction.
          </p>
          {partner && (
            <ButtonLink href={partner.url} newTab className="mt-8 self-start lg:mt-auto">
              See it live
              <ArrowUpRight className="size-4" />
            </ButtonLink>
          )}
        </Card>
        <div className="grid gap-4">
          <Card className="p-7">
            <Badge tone="sky">AI mentor</Badge>
            <h3 className="mt-4 text-lg font-medium text-ctp-bright">SBPS Ranchi</h3>
            <p className="mt-2 text-sm leading-6 text-ctp-subtext1">
              Our AI mentoring programme helped high-school students improve their grades, with
              tutoring and guidance shaped to how each of them learns.
            </p>
          </Card>
          <Card className="p-7">
            <Badge tone="green">Custom software</Badge>
            <h3 className="mt-4 text-lg font-medium text-ctp-bright">A university</h3>
            <p className="mt-2 text-sm leading-6 text-ctp-subtext1">
              We built AI that automated course registration, advising and feedback collection,
              making its administration more efficient.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}

function Founders() {
  return (
    <Section id="founders" className="py-20">
      <SectionHeading
        eyebrow="Founders"
        title={
          <>
            The people behind <em className="text-ctp-mauve">Vinaiak AI</em>
          </>
        }
      />
      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        <Card className="overflow-hidden p-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- a static site */}
          <img
            src="/founders.jpg"
            alt="Suryansh Dey and Shreyas Kumar, founders of Vinaiak AI"
            className="h-auto w-full rounded-2xl"
          />
        </Card>
        <div className="grid gap-4 sm:grid-cols-2">
          {FOUNDERS.map((founder) => (
            <Card key={founder.name} className="flex flex-col justify-between p-7">
              <div>
                <Badge tone="mauve">{founder.role}</Badge>
                <h3 className="mt-4 font-serif text-2xl text-ctp-bright">{founder.name}</h3>
                <p className="mt-1 text-sm text-ctp-subtext1">Founder of Vinaiak AI</p>
              </div>
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1 self-start text-sm font-medium text-ctp-mauve transition hover:text-ctp-pink"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

function GetStarted() {
  return (
    <Section className="py-8">
      <Card className="relative overflow-hidden px-6 py-16 text-center sm:px-12">
        <div aria-hidden className="section-glow absolute inset-0 -z-10" />
        <h2 className="mx-auto max-w-2xl font-serif text-4xl leading-[1.1] text-ctp-bright sm:text-5xl">
          Give every visitor an answer, <em className="text-ctp-mauve">any hour</em>.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[16px] leading-7 text-ctp-subtext1">
          Pay only for what your assistant uses, with credits that carry over.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={PORTAL_URL} variant="primary" size="lg">
            Get started
            <ArrowRight className="size-4" />
          </ButtonLink>
          <ButtonLink href="/pricing" size="lg">
            See pricing
          </ButtonLink>
        </div>
      </Card>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" className="grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <Eyebrow>Contact</Eyebrow>
        <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-ctp-bright sm:text-5xl">
          Let&apos;s talk about your <em className="text-ctp-mauve">organisation</em>
        </h2>
        <p className="mt-4 max-w-md text-[16px] leading-7 text-ctp-subtext1">
          Want a plan of your own as a premium partner, a mentor for your students, or software
          built for you? Tell us what you need, and we&apos;ll get back to you.
        </p>
        <a
          href={`mailto:${SALES_EMAIL}`}
          className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-ctp-surface1/70 bg-ctp-base px-4 py-3 text-sm text-ctp-text transition hover:border-ctp-surface2"
        >
          <IconTile size="size-9">
            <Mail className="size-4" />
          </IconTile>
          {SALES_EMAIL}
        </a>
      </div>
      <Card className="p-6 sm:p-8">
        <ContactForm />
      </Card>
    </Section>
  );
}
