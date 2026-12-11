import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Ryan Stulp, a Calgary-area real estate professional helping buyers, sellers, investors, builders, and commercial clients make informed decisions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Ryan"
        title="Direct advice. Serious follow-through."
        description="I help buyers, sellers, investors, builders, and commercial clients understand the opportunity, the risk, and the market before they make a move."
      />
      <section className="section">
        <div className="container split-grid">
          <div className="portrait-frame">
            <Image
              src="/images/ryan-stulp.jpg"
              alt="Portrait of Ryan Stulp"
              width={1066}
              height={1600}
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </div>
          <div className="prose">
            <span className="eyebrow">My story</span>
            <h2>From sales in Ontario to real estate in Calgary.</h2>
            <p>
              Before real estate, I spent years in sales in Ontario. When I
              moved to Calgary in 2022, I got my licence and built a career
              around the two parts of that work I enjoy most: helping people
              and negotiating on their behalf.
            </p>
            <p>
              I have grown my business here one client at a time. In 2026 I
              closed 30+ deals for first-time buyers, families moving up or
              downsizing, investors, and builders looking for inner-city lots.
              Every one of them got the same thing from me: straight answers,
              someone negotiating hard on their side, and a phone that gets
              answered.
            </p>
            <p>
              I would rather tell you the truth and lose a deal than talk you
              into the wrong one.
            </p>
            <h3>Outside of work</h3>
            <p>
              When I am not working, I am spending time with my wife and our
              growing family. You will also find me on the basketball court,
              at the rink, at the gym, or on a golf course whenever the
              Calgary weather allows.
            </p>
            <span className="eyebrow">The person behind the process</span>
            <h2>Built around communication and accountability.</h2>
            <p>
              I am licensed in Alberta for residential, commercial, and rural
              real estate. My approach is market-focused and education-first:
              explain what the data says, be candid about the risk, and give
              people room to make the right decision without pressure.
            </p>
            <p>
              I work with first-time and repeat buyers, homeowners preparing to
              sell, growing families, investors, builders, developers, rural
              clients, and commercial decision makers. That range matters: every
              property is different, but good representation always starts with
              clear priorities, informed negotiation, and details that do not get
              dropped.
            </p>
            <aside className="about-philosophy">
              <span className="eyebrow">Why the work matters</span>
              <h3>Confidence comes from clarity, not pressure.</h3>
              <p>
                A real estate decision can shape a family&apos;s next chapter, a
                business plan, or years of financial choices. My role is
                to make the trade-offs understandable and help clients choose
                what fits, even when the best move is to wait or walk away.
              </p>
            </aside>
            <h3>What you can expect</h3>
            <ul>
              <li>Plain-language market and property guidance</li>
              <li>A strategy shaped around your timing and risk tolerance</li>
              <li>Honest pricing and positioning guidance for sellers</li>
              <li>Direct communication before, during, and after the deal</li>
              <li>Strong follow-through across documents, conditions, and possession</li>
            </ul>
            <Link className="button button-primary" href="/contact">
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
      <CtaBand
        title="Bring me the real question, even if you are early."
        label="Contact Ryan"
      />
    </>
  );
}
