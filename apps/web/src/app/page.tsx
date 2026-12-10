import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui";
import { PublicNav } from "@/components/PublicNav";
import { RosterExample } from "@/components/RosterExample";
import { Card, DrawLine, Float, Glow, LandingRoot, Reveal, RevealGroup, RevealItem, Rise, ScrollLine, Tick } from "@/components/landing";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "HealthFlow | Fair duty rosters for Ghana's health facilities",
  description:
    "HealthFlow builds the monthly staff roster for a health facility from its own shifts and rules, checks it against Ghana's Labour Act before it is published, and prints the A4 sheet staff already recognise.",
  openGraph: { title: "HealthFlow | Fair duty rosters for Ghana's health facilities", description: "Duty rostering and labour-law checks for Ghanaian health facilities.", type: "website", locale: "en_GH" },
};

const H2 = "text-2xl font-semibold leading-snug sm:text-3xl";
const SECTION = "mx-auto w-full max-w-6xl px-4 py-16 sm:px-5 sm:py-24";
const EYEBROW = "mb-3 text-sm font-semibold tracking-[0.14em] text-[var(--gold-text)] uppercase";
const CARD = "h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.02),0_12px_32px_-18px_rgba(10,47,44,0.28)] transition-colors hover:border-[var(--accent)]";

const CHECKS = ["Hours per day and per week", "Longest unbroken rest in each seven days", "Gap between consecutive shifts", "Consecutive duty days", "Consecutive nights", "Approved leave and minimum coverage"];
const PROOF = ["Checked against the Labour Act", "Prints the A4 sheet you know", "Billed in cedis, Mobile Money accepted", "Works on staff phones"];

const PROBLEMS = [
  { t: "Thirty-one days, by hand.", d: "A senior officer spends hours each month drawing a grid of staff against days, usually while carrying a clinical load." },
  { t: "Nothing can be checked.", d: "A paper roster cannot be compared against approved leave, rest entitlements, minimum coverage, or last month's night duties. There is no practical way to hold all of it in view at once." },
  { t: "Errors surface at the shift.", d: "A clash is discovered when somebody does not arrive, not when the roster is drawn." },
];

const STEPS = [
  "Set up your shifts, cadres and rules once.",
  "Generate the month.",
  "Review and resolve what the system flags.",
  "Approve, publish and print.",
];

const FEATURES = [
  { t: "Automatic roster generation", d: "A month built from your shifts, cadres and approved leave." },
  { t: "Duty patterns", d: "5 on 2 off, 4 nights 3 off, or the cycle your facility uses." },
  { t: "Leave with coverage warnings", d: "See who is short before you approve." },
  { t: "Roster-linked attendance", d: "Record who worked against who was rostered." },
  { t: "Duty swaps with checks", d: "A swap is checked against the rules before it is approved." },
  { t: "Duties on a phone", d: "Staff see their own duties without asking the office." },
  { t: "Fairness reporting", d: "Nights, weekends and holidays against the cadre average." },
  { t: "A4 print", d: "The same layout your paper roster already has." },
];

const HERE = [
  "Works for a CHPS compound of six and a hospital of three hundred.",
  "Usable on the phones staff already have.",
  "Prints what staff already read.",
  "Billed in cedis, payable by Mobile Money or bank transfer.",
];

const FAQ = [
  { q: "Do we need internet all the time?", a: "No for reading a published roster you have printed. Yes for generating the roster and recording attendance." },
  { q: "Who owns our data?", a: "You do. You can export all of it at any time, in a spreadsheet format, without asking and without a fee." },
  { q: "What happens if we stop paying?", a: "Your data is not deleted or held. You can export it, and it is removed within 90 days of the agreement ending." },
  { q: "Who can see staff information?", a: "Only people at your facility that you give accounts to. Each staff member can see their own record and nobody else's." },
  { q: "Is staff medical information stored?", a: "No. Sick leave records the leave type and the dates. There is no field anywhere for a condition or a medical note." },
  { q: "Do we have to stop using paper?", a: "No. The system prints the same A4 roster, and most facilities run both for the first month." },
  { q: "What if the roster the system produces is wrong?", a: "Every assignment can be changed by hand, and the system explains why it made each one." },
  { q: "Who is behind this?", a: "PS Tech, a Ghanaian software company in Wa." },
];

const LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "SoftwareApplication", name: "HealthFlow", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: "Duty rostering and labour-law checks for health facilities in Ghana." },
    { "@type": "Organization", name: "PS Tech", address: { "@type": "PostalAddress", addressLocality: "Wa", addressRegion: "Upper West Region", addressCountry: "GH" } },
  ],
};

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "PS Tech", url: SITE_URL, logo: `${SITE_URL}/logo.png`, address: { "@type": "PostalAddress", addressLocality: "Wa", addressRegion: "Upper West Region", addressCountry: "GH" }, telephone: "+233554571800" },
    { "@type": "SoftwareApplication", name: SITE_NAME, url: SITE_URL, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE_DESCRIPTION, inLanguage: "en-GH", publisher: { "@type": "Organization", name: "PS Tech" }, areaServed: { "@type": "Country", name: "Ghana" } },
  ],
}).replace(/</g, "\\u003c");

export default function LandingPage() {
  return (
    <LandingRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <ScrollLine />
      <PublicNav />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />

        <section className="on-ink grid-paper relative isolate overflow-hidden" aria-labelledby="hero">
          <Glow />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-5 sm:py-24 lg:grid-cols-[5fr_6fr]">
            <div className="min-w-0">
              <Rise>
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1.5 text-sm">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--gold)] shadow-[0_0_0_4px_rgba(217,172,60,0.25)]" />
                  Piloting at Sombo Health Centre
                </p>
              </Rise>
              <Rise delay={0.08}>
                <h1 id="hero" className="text-4xl leading-[1.05] font-semibold sm:text-6xl">
                  Fair duty rosters, built on <span className="shimmer-gold">your own rules.</span>
                </h1>
              </Rise>
              <Rise delay={0.18}>
                <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-[var(--muted)]">
                  HealthFlow builds your monthly staff roster from your own shifts and rules, checks it against Ghana&apos;s Labour Act before it is published, and prints the A4 sheet your staff already recognise.
                </p>
              </Rise>
              <Rise delay={0.28}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/register" className="sheen">Register your facility</ButtonLink>
                  <ButtonLink href="#how" variant="secondary">
                    See how it works
                  </ButtonLink>
                </div>
              </Rise>
            </div>
            <Float className="relative min-w-0">
              <div className="on-paper min-w-0 rounded-2xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
                <RosterExample />
              </div>
            </Float>
          </div>
        </section>

        <section className="border-y border-[var(--border)] bg-[var(--surface)]" aria-label="At a glance">
          <RevealGroup as="ul" className="mx-auto grid max-w-6xl gap-x-6 gap-y-3 px-4 py-5 sm:grid-cols-2 sm:px-5 lg:grid-cols-4">
            {PROOF.map((p) => (
              <RevealItem as="li" key={p} className="flex items-center gap-3 text-[15px] font-medium">
                <Tick />
                {p}
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <section aria-labelledby="problem">
          <div className={SECTION}>
            <Reveal>
              <p className={EYEBROW}>The problem</p>
              <h2 id="problem" className={`${H2} max-w-[22ch]`}>
                The monthly roster is the hardest page in the facility.
              </h2>
            </Reveal>
            <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
              {PROBLEMS.map((p, i) => (
                <RevealItem key={p.t}>
                  <Card className="h-full">
                    <div className={CARD}>
                      <span className="figures text-sm font-semibold text-[var(--gold-text)]">0{i + 1}</span>
                      <h3 className="mt-3 text-xl font-semibold">{p.t}</h3>
                      <p className="mt-2 leading-relaxed text-[var(--muted)]">{p.d}</p>
                    </div>
                  </Card>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section id="how" className="on-ink" aria-labelledby="how-h">
          <div className={SECTION}>
            <Reveal>
              <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-[var(--accent-text)] uppercase">How it works</p>
              <h2 id="how-h" className={H2}>
                From your rules to a printed roster in four steps.
              </h2>
            </Reveal>
            <div className="relative mt-12">
              <DrawLine className="absolute top-5 right-[12%] left-[12%] hidden h-px lg:block" />
              <RevealGroup as="ol" className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((s, i) => (
                  <RevealItem as="li" key={s} className="flex gap-4 lg:flex-col lg:items-center lg:text-center">
                    <span className="figures relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-lg font-semibold text-[#1a1405] shadow-[0_0_0_6px_var(--ink)]">{i + 1}</span>
                    <p className="max-w-[24ch] pt-1.5 leading-snug lg:pt-3">{s}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </section>

        <section className="bg-[var(--surface)]" aria-labelledby="checked">
          <div className={`${SECTION} grid items-start gap-12 lg:grid-cols-[1fr_1fr]`}>
            <Reveal>
              <p className={EYEBROW}>Labour law, built in</p>
              <h2 id="checked" className={H2}>
                Checked before it is published.
              </h2>
              <div className="mt-6 max-w-[60ch] space-y-4 leading-relaxed">
                <p>
                  HealthFlow flags what breaches a limit, blocks publication where the breach is statutory, and records any override with a reason and a named approver.
                </p>
                <p>
                  A night shift running 20:00 to 08:00 is twelve hours against a normal working day of eight. Four of them in a week is forty-eight hours. A morning shift the day after a night shift is not possible at all. These are the things a manual roster misses, and the things a facility is asked about afterwards.
                </p>
                <p>At the end of the month, a signed compliance report shows how every duty was scheduled.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="on-ink rounded-2xl p-6 shadow-[0_30px_70px_-30px_rgba(10,47,44,0.7)] sm:p-8">
                <p className="text-sm font-semibold tracking-[0.14em] text-[var(--accent-text)] uppercase">Computed for every staff member</p>
                <RevealGroup as="ul" className="mt-5 grid gap-3" stagger={0.1}>
                  {CHECKS.map((c) => (
                    <RevealItem as="li" key={c} className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] px-4 py-3">
                      <Tick />
                      {c}
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="features" aria-labelledby="features-h">
          <div className={SECTION}>
            <Reveal>
              <p className={EYEBROW}>What it does</p>
              <h2 id="features-h" className={H2}>
                Everything the duty office does, in one place.
              </h2>
            </Reveal>
            <RevealGroup as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
              {FEATURES.map((f) => (
                <RevealItem as="li" key={f.t}>
                  <Card className="h-full">
                    <div className={`${CARD} group relative overflow-hidden p-5`}>
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-500 group-hover:scale-x-100" />
                      <h3 className="font-semibold">{f.t}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{f.d}</p>
                    </div>
                  </Card>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section className="on-ink relative isolate overflow-hidden" aria-labelledby="here">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-[var(--gold)] opacity-[0.10] blur-[100px]" />
          <div className={SECTION}>
            <Reveal>
              <h2 id="here" className={H2}>
                Built for facilities here
              </h2>
            </Reveal>
            <RevealGroup as="ul" className="mt-10 grid gap-4 sm:grid-cols-2">
              {HERE.map((h) => (
                <RevealItem as="li" key={h}>
                  <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-6 text-lg leading-relaxed">{h}</div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section id="pricing" aria-labelledby="pricing-h">
          <div className={`${SECTION} grid gap-5 lg:grid-cols-2`}>
            <Reveal>
              <Card className="h-full">
                <div className={`${CARD} p-8`}>
                  <p className={EYEBROW}>Pricing</p>
                  <h2 id="pricing-h" className={H2}>
                    Priced in cedis, by staff size.
                  </h2>
                  <p className="mt-4 max-w-xl leading-relaxed">Prices are in Ghana cedis and depend on the number of staff. Setup and data migration are quoted separately.</p>
                  <p className="mt-6">
                    <Link href="/pricing" className="font-medium text-[var(--accent-text)] underline underline-offset-4">
                      See the plans
                    </Link>
                  </p>
                </div>
              </Card>
            </Reveal>
            <Reveal delay={0.1}>
              <Card className="h-full">
                <div className={`${CARD} p-8`}>
                  <p className={EYEBROW}>In use</p>
                  <h2 id="used" className={H2}>
                    Where it is being used
                  </h2>
                  <p className="mt-4 leading-relaxed">HealthFlow is currently being piloted at Sombo Health Centre in the Nadowli-Kaleo District, Upper West Region.</p>
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        <section id="faq" className={`${SECTION} max-w-3xl`} aria-labelledby="faq-h">
          <Reveal>
            <h2 id="faq-h" className={H2}>
              Questions a facility head asks
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-5 py-1 transition-colors open:bg-[var(--surface-2)]">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-[var(--muted)] transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 leading-relaxed text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="on-ink relative isolate overflow-hidden" aria-labelledby="cta">
          <Glow />
          <Reveal className="relative">
            <div className={`${SECTION} flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between`}>
              <h2 id="cta" className="max-w-[24ch] text-3xl font-semibold sm:text-4xl">
                Register your facility and give your staff a code.
              </h2>
              <ButtonLink href="/register" className="sheen">Register your facility</ButtonLink>
            </div>
          </Reveal>
        </section>
      </main>
    </LandingRoot>
  );
}
