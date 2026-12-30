import Link from "next/link";
import { SITE, type PublicSiteIdentity } from "@/lib/site";

export function SiteFooter({ identity }: { identity: PublicSiteIdentity }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2>Real estate, with a clear next step.</h2>
          <p>
            Straight answers and practical guidance for buyers, sellers,
            investors, builders, and developers across Calgary and area.
          </p>
          <div className="button-row" data-analytics-location="site_footer">
            <a className="button button-light" href={identity.phoneHref}>
              {identity.phoneDisplay}
            </a>
            <a
              className="button button-secondary"
              href={`mailto:${identity.email}`}
            >
              Email Ryan
            </a>
          </div>
        </div>
        <nav className="footer-links" aria-label="Services">
          <strong>Explore</strong>
          <Link href="/listings">Listings</Link>
          <Link href="/market-updates">Market updates</Link>
          <Link href="/buying-calgary">Buying in Calgary</Link>
          <Link href="/selling-calgary">Selling in Calgary</Link>
          <Link href="/home-evaluation">Home evaluation</Link>
          <Link href="/sell-your-lot-calgary">Sell your inner-city lot</Link>
          <Link href="/commercial-real-estate-calgary">Commercial real estate</Link>
          <Link href="/real-estate-investing-calgary">Real estate investing</Link>
          <Link href="/rural-real-estate-calgary">Rural real estate</Link>
        </nav>
        <nav className="footer-links" aria-label="Company">
          <strong>Ryan Stulp</strong>
          <Link href="/about">About</Link>
          <Link href="/calgary-areas">Calgary areas</Link>
          <Link href="/contact">Contact</Link>
          <a href={identity.facebook} rel="noreferrer" target="_blank">
            Facebook
          </a>
          <a href={SITE.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href={SITE.instagram} rel="noreferrer" target="_blank">
            Instagram
          </a>
          {identity.bookingUrl ? (
            <a href={identity.bookingUrl} rel="noreferrer" target="_blank">
              Book a conversation
            </a>
          ) : null}
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {identity.licensedName}. All rights
          reserved.
        </span>
        <span>
          {identity.brokerage} · {identity.address}
        </span>
      </div>
    </footer>
  );
}
