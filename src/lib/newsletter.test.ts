import { describe, expect, it } from "vitest";
import {
  buildNewsletterEmail,
  deliveryStatusFromWebhook,
  newsletterDeliveryDetail,
  newsletterTeaser,
  normalizeNewsletterEmail,
} from "@/lib/newsletter";
import { resolveSiteIdentity } from "@/lib/site";

describe("newsletter contact helpers", () => {
  it("normalizes contact emails", () => {
    expect(normalizeNewsletterEmail(" Ryan@Example.COM ")).toBe("ryan@example.com");
  });
});

describe("buildNewsletterEmail", () => {
  it("creates safe branded HTML, a public article link, and an unsubscribe link", () => {
    const result = buildNewsletterEmail({
      title: "September <update>",
      excerpt: "A useful Calgary snapshot.",
      body: "Read the [area guide](/calgary-areas). <script>alert(1)</script>\n\n## Inventory\n\nFull detail stays on the site.\n\n## Want to talk?",
      slug: "september-update",
      coverImageUrl: "/market-update-media/update-id",
      identity: resolveSiteIdentity(null),
    });

    expect(result.articleUrl).toBe("https://ryanstulp.ca/market-updates/september-update");
    expect(result.html).toContain("September &lt;update&gt;");
    expect(result.html).toContain('href="https://ryanstulp.ca/calgary-areas"');
    expect(result.html).toContain('src="https://ryanstulp.ca/market-update-media/update-id"');
    expect(result.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(result.html).not.toContain("<script>alert(1)</script>");
    expect(result.html).toContain("{{{RESEND_UNSUBSCRIBE_URL}}}");
    expect(result.text).toContain("Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}");
  });

  it("sends a short personal teaser instead of the full article", () => {
    const result = buildNewsletterEmail({
      title: "Rates are up",
      excerpt: "What it means for Calgary.",
      body: "Opening takeaway.\n\n## If you're buying\n\nLong buyer detail.\n\n## If you're selling\n\nLong seller detail.\n\n## Want to talk through your numbers?\n\nContact me.",
      slug: "rates-are-up",
      coverImageUrl: null,
      identity: resolveSiteIdentity(null),
    });

    expect(result.html).toContain("Opening takeaway.");
    expect(result.html).toContain("If you&#039;re buying");
    expect(result.html).toContain("If you&#039;re selling");
    expect(result.html).not.toContain("Long buyer detail.");
    expect(result.html).not.toContain("Want to talk through your numbers?");
    expect(result.html).toContain("Read the full breakdown");
    expect(result.html).toContain("Just hit reply");
    expect(result.html).toContain('src="https://ryanstulp.ca/images/ryan-stulp-email.jpg"');
    expect(result.text).toContain("Read the full breakdown: https://ryanstulp.ca/market-updates/rates-are-up");
    expect(result.text).not.toContain("Long seller detail.");
  });
});

describe("newsletterTeaser", () => {
  it("keeps a lone question heading", () => {
    expect(newsletterTeaser("## Is now a good time?\n\nText.").topics).toEqual([
      "Is now a good time?",
    ]);
  });
});

describe("Resend delivery helpers", () => {
  it("stores operational events and ignores engagement events", () => {
    expect(deliveryStatusFromWebhook("email.delivered")).toBe("delivered");
    expect(deliveryStatusFromWebhook("email.delivery_delayed")).toBe("delivery_delayed");
    expect(deliveryStatusFromWebhook("email.opened")).toBeNull();
    expect(deliveryStatusFromWebhook("email.clicked")).toBeNull();
  });

  it("extracts a bounded delivery failure reason", () => {
    expect(
      newsletterDeliveryDetail("email.failed", {
        failed: { reason: "Mailbox unavailable" },
      }),
    ).toBe("Mailbox unavailable");
  });
});
