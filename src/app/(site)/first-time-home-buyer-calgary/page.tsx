import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { InlineTestimonial } from "@/components/inline-testimonial";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "First-Time Home Buyer Calgary",
  description:
    "Buying your first home in Calgary? A step-by-step plan from pre-approval to possession, the real costs to budget for, and the first-time buyer programs worth asking about.",
  alternates: { canonical: "/first-time-home-buyer-calgary" },
};

const STEPS = [
  {
    title: "Get pre-approved",
    body: "Before we look at homes, talk to a mortgage broker or lender. A pre-approval tells you what you can actually borrow, holds a rate for a period of time, and makes your offer stronger when you find the right place. I can connect you with a broker I trust.",
  },
  {
    title: "Set a budget you are comfortable with",
    body: "The amount you qualify for and the amount you want to spend are not always the same. We will look at the monthly payment, condo fees if there are any, property taxes, utilities, and the cash you need on closing day so there are no surprises.",
  },
  {
    title: "Pick the right areas and home type",
    body: "Condo, townhouse, duplex or detached; new build or resale; inner city or the suburbs. I will show you what your budget buys in different parts of Calgary and the surrounding area, and the trade-offs that come with each.",
  },
  {
    title: "Make a smart offer",
    body: "When you find the one, I pull recent sales so we know what the home is really worth, then write an offer that protects you with the right conditions, usually financing and a home inspection. I handle the negotiating.",
  },
  {
    title: "Conditions, paperwork and possession",
    body: "Once the offer is accepted, I keep every deadline moving: the inspection, financing approval, condo documents if it is a condo, and your lawyer. Then you get the keys on possession day.",
  },
];

const COSTS = [
  {
    title: "Down payment",
    body: "As little as 5% on the first $500,000 of the price, and 10% on the portion above that. Put down less than 20% and your mortgage will need default insurance, which is usually added to the mortgage rather than paid up front.",
  },
  {
    title: "No land transfer tax in Alberta",
    body: "Alberta does not charge a land transfer tax like Ontario or B.C. Instead you pay Land Titles registration fees, which are much smaller. Your lawyer handles them.",
  },
  {
    title: "Closing costs",
    body: "Budget for legal fees, title insurance, a home inspection, any property tax or condo fee adjustments, and moving costs. Many lenders suggest setting aside 1.5% to 4% of the price on top of your down payment.",
  },
];

const PROGRAMS = [
  {
    title: "First Home Savings Account (FHSA)",
    body: "Contributions are tax-deductible and withdrawals for a first home are tax-free. If you are planning to buy in the next few years, it is worth opening one now.",
  },
  {
    title: "RRSP Home Buyers' Plan",
    body: "Lets first-time buyers withdraw from their RRSP toward a home and repay it over time.",
  },
  {
    title: "First-time buyer GST rebate on new homes",
    body: "Buying a brand-new home? First-time buyers can get the full GST back on new homes up to $1 million, with a partial rebate up to $1.5 million.",
  },
  {
    title: "30-year amortization",
    body: "First-time buyers can qualify for a 30-year amortization on an insured mortgage, which lowers the monthly payment.",
  },
];

export default function FirstTimeBuyerPage() {
  return (
    <>
      <PageHero
        eyebrow="First-time home buyers in Calgary"
        title="Buying your first home, explained step by step."
        description="I work with a lot of first-time buyers. I will walk you through every step, from pre-approval to the day you get your keys, and make sure you know exactly what you are signing up for."
      />
      <section className="section">
        <div className="container stack">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">Five steps from renting to owning.</h2>
          <div className="steps">
            {STEPS.map((step, index) => (
              <article className="step" key={step.title}>
                <span className="step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">What it really costs</span>
            <h2 className="section-title">Know the numbers before you shop.</h2>
          </div>
          <div className="prose">
            {COSTS.map((cost) => (
              <div key={cost.title}>
                <h3>{cost.title}</h3>
                <p>{cost.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">Programs to ask about</span>
            <h2 className="section-title">Help that is available to first-time buyers.</h2>
            <p className="lede">
              These programs change from time to time, so confirm the current
              rules and limits with your mortgage broker or accountant before
              you count on them.
            </p>
          </div>
          <div className="prose">
            {PROGRAMS.map((program) => (
              <div key={program.title}>
                <h3>{program.title}</h3>
                <p>{program.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <InlineTestimonial
            author="Abdul Husain"
            quote="I recently worked with Ryan to purchase my first home. As it was my first time he went out of his way to explain the process and help me out with the home inspection and some repairs."
          />
        </div>
      </section>
      <FaqSection
        title="Questions first-time buyers ask"
        items={[
          {
            question: "Does it cost anything to work with Ryan as a buyer?",
            answer:
              "In most Calgary purchases, the buyer's agent is paid out of the sale by the seller's side, so you usually do not pay me directly. I will explain exactly how it works for the home you are buying before you sign anything.",
          },
          {
            question: "When should I contact Ryan?",
            answer:
              "Earlier is better, even six to twelve months before you plan to buy. That gives us time to sort out financing, savings and the right areas so you are ready when the right home comes up.",
          },
          {
            question: "Should I buy a condo, a townhouse or a house first?",
            answer:
              "It depends on your budget, your plans for the next five years and how much maintenance you want. I will show you what each option costs to own each month, not just the purchase price.",
          },
          {
            question: "Can Ryan help if I am buying a new build?",
            answer:
              "Yes. Builders have their own sales team working for them. I can represent you, review the contract, and make sure you understand the deposits, timelines and what is included.",
          },
        ]}
      />
      <section className="section surface">
        <div className="container split-grid">
          <div className="stack">
            <span className="eyebrow">Start here</span>
            <h2 className="section-title">Tell me where you are at.</h2>
            <p className="lede">
              Not pre-approved yet? Just starting to save? That is fine. Tell me
              your timing and what you are hoping for, and I will lay out the
              next steps. You can also see my{" "}
              <Link href="/buying-calgary">general buying guide</Link>.
            </p>
          </div>
          <LeadForm
            source="buying-page"
            defaultIntent="buy"
            pageUrl="/first-time-home-buyer-calgary"
          />
        </div>
      </section>
      <CtaBand
        title="Want to know what you can afford in Calgary?"
        href="/contact"
        label="Talk to Ryan"
      />
    </>
  );
}
