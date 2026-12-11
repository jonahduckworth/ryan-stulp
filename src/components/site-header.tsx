import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { NAV_ITEMS, type PublicSiteIdentity } from "@/lib/site";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader({ identity }: { identity: PublicSiteIdentity }) {
  return (
    <>
      <div className="identity-strip">
        Ryan Stulp · Licensed real estate professional with {identity.brokerage}
      </div>
      <header className="site-header">
        <div className="container nav-row">
          <Link className="brand" href="/" aria-label="Ryan Stulp home">
            <Image
              src="/brand/ryan-stulp-horizontal-color.png"
              alt={`Ryan Stulp, ${identity.brokerage}`}
              width={2800}
              height={503}
              priority
            />
          </Link>
          <nav
            className="desktop-nav"
            aria-label="Primary navigation"
            data-analytics-location="site_header"
          >
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a
              className="header-phone"
              href={identity.phoneHref}
              data-analytics-event="phone_click"
            >
              <Phone aria-hidden="true" size={16} strokeWidth={2.4} />
              {identity.phoneDisplay}
            </a>
            <Link className="button button-primary" href="/contact">
              Start a conversation
            </Link>
          </nav>
          <div className="mobile-actions">
            <a
              className="button button-primary header-call"
              href={identity.phoneHref}
              aria-label={`Call Ryan at ${identity.phoneDisplay}`}
              data-analytics-event="phone_click"
            >
              <Phone aria-hidden="true" size={16} strokeWidth={2.4} />
              Call
            </a>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
