import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { SITE } from "@/lib/site";

// Cover photo served from the related market update ("What Is Your Calgary
// Lot Worth to a Builder?"), the same route the article itself uses.
const LOT_PHOTO = "/market-update-media/397cdca4-cbdd-42c2-975b-f89d91a9ba35";

const COMMUNITIES = [
  "Killarney",
  "Glengarry",
  "Glenbrook",
  "Altadore",
  "Richmond",
  "Rosscarrock",
  "Shaganappi",
  "Sunalta",
  "Bowness",
  "Montgomery",
  "Parkdale",
  "Banff Trail",
  "Capitol Hill",
  "Mount Pleasant",
  "Tuxedo",
  "Renfrew",
  "Bridgeland",
  "Crescent Heights",
  "Hillhurst",
  "West Hillhurst",
  "Marda Loop",
  "South Calgary",
  "Bankview",
  "Elbow Park",
  "Mayland Heights",
  "Inglewood",
  "Ramsay",
  "Haysboro",
  "Kingsland",
];

export const metadata: Metadata = {
  title: "Sell Your Infill Lot in Calgary to a Builder",
  description:
    "Own an older home on a 50' lot in Killarney, Bowness, Altadore or another inner-city Calgary community? Find out what builders will pay. Free lot evaluation.",
  alternates: { canonical: "/sell-your-lot-calgary" },
};

export default function SellYourLotPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Inner-city lot sales to builders",
          serviceType: "Infill lot and land sales",
          url: `${SITE.url}/sell-your-lot-calgary`,
          provider: { "@id": `${SITE.url}/#agent` },
          areaServed: COMMUNITIES.map((name) => ({
            "@type": "Place",
            name: `${name}, Calgary, AB`,
          })),
        }}
      />
      <PageHero
        eyebrow="Inner-city lots"
        title="Sell your inner-city lot to a Calgary builder."
        description="If you own an older home on a 50' lot in an inner-city Calgary community, your land may be worth more to a builder than your house is to a family buyer. I work with local builders who are actively looking for lots, and I can tell you what yours is likely worth before you decide anything."
      />
      <section className="section-tight">
        <div className="container stack">
          <div className="button-row" data-analytics-location="lot_hero">
            <a className="button button-primary" href="#lot-evaluation">
              What&apos;s my lot worth?
            </a>
            <a className="button button-secondary" href={SITE.phoneHref}>
              Call or text {SITE.phoneDisplay}
            </a>
          </div>
          <Image
            src={LOT_PHOTO}
            alt="Aerial view of an inner-city Calgary lot outlined in red"
            width={4000}
            height={1750}
            sizes="(max-width: 1280px) 100vw, 1240px"
            style={{ height: "auto", width: "100%" }}
          />
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">Why not sell straight to a builder?</span>
            <h2 className="section-title">
              One offer has no reason to be your best offer.
            </h2>
          </div>
          <div className="prose">
            <p>
              You can, but one builder making one offer has no reason to pay
              top dollar. When I bring your lot to several builders at once,
              they compete for it, and that competition is what moves the
              price. I also know what builders have recently paid for
              comparable lots, so you&apos;ll know whether an offer is fair
              before you sign anything.
            </p>
            <ul>
              <li>
                <strong>Several buyers, not one:</strong> I work with builders
                who are always looking for their next project.
              </li>
              <li>
                <strong>Real numbers:</strong> pricing based on recent land
                sales, lot width and zoning, not a lowball guess.
              </li>
              <li>
                <strong>Your terms:</strong> possession dates, rent-back or
                conditions that fit your plans, negotiated for you.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">Who this is for</span>
            <h2 className="section-title">Owners of older homes on good land.</h2>
          </div>
          <div className="prose">
            <ul>
              <li>
                Homeowners with an older bungalow or a home that needs major
                work on a 50&apos; (or wider) lot
              </li>
              <li>
                Estates and families selling a parent&apos;s home in an
                established community
              </li>
              <li>Owners of side-by-side lots who could sell together for more</li>
              <li>Builders and developers looking for their next infill site</li>
            </ul>
            <h3>What builders are looking for</h3>
            <ul>
              <li>
                <strong>Lot width:</strong> 50&apos; lots are in highest demand;
                25&apos; and 33&apos; lots and corner lots also sell
              </li>
              <li>
                <strong>Zoning:</strong> since Calgary&apos;s 2024 citywide
                rezoning, many inner-city lots are R-CG, which allows rowhouses
                and secondary suites
              </li>
              <li>
                <strong>Location:</strong> close to transit, schools and main
                streets
              </li>
              <li>
                <strong>Condition matters less than you think:</strong> on many
                infill sales, builders are paying for the land
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">How it works</span>
            <h2 className="section-title">Two numbers, then your call.</h2>
          </div>
          <div className="prose">
            <ol>
              <li>
                Tell me your address. I&apos;ll check the lot size, zoning and
                recent land sales nearby.
              </li>
              <li>
                I&apos;ll give you two numbers: what a family buyer would likely
                pay and what a builder would likely pay.
              </li>
              <li>
                If the builder number makes sense, I&apos;ll bring the lot to
                builders I work with, list it publicly, or both, depending on
                what gets you the best price and terms.
              </li>
              <li>
                I handle the negotiation, conditions and timing through to
                possession.
              </li>
            </ol>
            <p>
              Want the details first? Read{" "}
              <Link href="/market-updates/sell-your-lot-calgary">
                What Is Your Calgary Lot Worth to a Builder?
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">Builders</span>
            <h2 className="section-title">Looking for lots?</h2>
          </div>
          <div className="prose" data-analytics-location="lot_builders">
            <p>
              I regularly hear about owners thinking about selling before their
              homes hit the market. Tell me what you&apos;re looking for
              (communities, lot width, zoning and budget) and I&apos;ll let you
              know when something fits.
            </p>
            <Link className="button button-primary" href="/contact">
              Tell Ryan what you&apos;re building
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="stack">
            <span className="eyebrow">Where</span>
            <h2 className="section-title">Every inner-city community.</h2>
          </div>
          <div className="prose">
            <p>
              {COMMUNITIES.join(", ")} and anywhere else an older home sits on
              a buildable lot. Builders are always looking for their next
              project, so if you own inner-city land, it&apos;s worth knowing
              what it&apos;s worth to them.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="lot-evaluation">
        <div className="container split-grid">
          <div className="prose">
            <h2>Find out what your lot is worth.</h2>
            <p>
              Free, no obligation. Call or text Ryan at{" "}
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>, or share the
              address and what you know about the lot (width, zoning, your
              timing) and I&apos;ll come back with both numbers.
            </p>
            <ul>
              <li>No obligation to list</li>
              <li>Confidential and specific to your property</li>
              <li>Builder and family-buyer value, side by side</li>
            </ul>
          </div>
          <LeadForm
            source="home-evaluation"
            defaultIntent="sell"
            includeAddress
            pageUrl="/sell-your-lot-calgary"
          />
        </div>
      </section>

      <CtaBand
        title="Own an older home on inner-city land?"
        href="#lot-evaluation"
        label="Get your lot evaluation"
      />
    </>
  );
}
