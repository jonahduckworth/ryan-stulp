import {
  parseMarketUpdateBody,
  parseMarketUpdateInline,
} from "@/lib/market-updates";
import type {
  NewsletterDeliveryStatus,
} from "@/lib/types";
import type { PublicSiteIdentity } from "@/lib/site";

export const NEWSLETTER_CONSENT_VERSION = "2026-09-03";
export const NEWSLETTER_HEADSHOT_PATH = "/images/ryan-stulp-email.jpg";

export function normalizeNewsletterEmail(email: string) {
  return email.trim().toLowerCase();
}

export function newsletterContactName(firstName: string, lastName: string) {
  return [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function absoluteUrl(href: string, siteUrl: string) {
  return href.startsWith("/") ? new URL(href, siteUrl).toString() : href;
}

function renderInlineHtml(text: string, siteUrl: string) {
  return parseMarketUpdateInline(text)
    .map((part) =>
      part.type === "text"
        ? escapeHtml(part.text)
        : `<a href="${escapeHtml(absoluteUrl(part.href, siteUrl))}" style="color:#a9152d;text-decoration:underline;text-underline-offset:3px">${escapeHtml(part.text)}</a>`,
    )
    .join("");
}

const SANS = "font-family:Arial,sans-serif";

// The email is a short personal teaser; the full article lives on the site.
export function newsletterTeaser(body: string) {
  const blocks = parseMarketUpdateBody(body);
  let opening: string | null = null;
  const headings: string[] = [];
  for (const block of blocks) {
    if (block.type === "paragraph" && opening === null) opening = block.text;
    if (block.type === "heading" && block.level === 2) headings.push(block.text);
  }
  // A closing call-to-action heading ("Want to talk...?") reads oddly as a
  // topic, so drop a final question heading.
  if (headings.length > 1 && headings[headings.length - 1].endsWith("?")) {
    headings.pop();
  }
  return { opening, topics: headings.slice(0, 5) };
}

function renderTeaserHtml(body: string, siteUrl: string) {
  const { opening, topics } = newsletterTeaser(body);
  const intro = opening
    ? `<p style="color:#272727;${SANS};font-size:17px;line-height:1.65;margin:0 0 22px">${renderInlineHtml(opening, siteUrl)}</p>`
    : "";
  const list = topics.length
    ? `<p style="color:#111111;${SANS};font-size:15px;font-weight:700;margin:0 0 8px">In the full update:</p><ul style="color:#272727;${SANS};font-size:16px;line-height:1.6;margin:0 0 8px;padding-left:22px">${topics
        .map((topic) => `<li style="margin:0 0 6px">${renderInlineHtml(topic, siteUrl)}</li>`)
        .join("")}</ul>`
    : "";
  return intro + list;
}

export function buildNewsletterEmail({
  title,
  excerpt,
  body,
  slug,
  coverImageUrl,
  identity,
}: {
  title: string;
  excerpt: string;
  body: string;
  slug: string;
  coverImageUrl: string | null;
  identity: PublicSiteIdentity;
}) {
  const articleUrl = new URL(`/market-updates/${slug}`, identity.url).toString();
  const headshotUrl = new URL(NEWSLETTER_HEADSHOT_PATH, identity.url).toString();
  const teaser = newsletterTeaser(body);
  const image = coverImageUrl
    ? `<img src="${escapeHtml(absoluteUrl(coverImageUrl, identity.url))}" alt="" width="640" style="display:block;height:auto;margin:0 0 28px;max-width:100%;width:100%" />`
    : "";
  const html = `<!doctype html>
<html lang="en">
  <body style="background:#f8f6f2;margin:0;padding:0">
    <div style="display:none;max-height:0;overflow:hidden">${escapeHtml(excerpt)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f6f2;padding:24px 12px">
      <tr><td align="center">
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #d8d3cb;max-width:640px;width:100%">
          <tr><td style="border-top:5px solid #d51f3c;padding:32px 34px 14px">
            <p style="color:#a9152d;font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.12em;margin:0 0 14px;text-transform:uppercase">Calgary market update</p>
            <h1 style="color:#111111;font-family:Arial,sans-serif;font-size:34px;line-height:1.15;margin:0 0 16px">${escapeHtml(title)}</h1>
            <p style="color:#5a5a57;font-family:Arial,sans-serif;font-size:18px;line-height:1.55;margin:0 0 24px">${escapeHtml(excerpt)}</p>
          </td></tr>
          <tr><td style="padding:0 34px 34px">
            ${image}
            ${renderTeaserHtml(body, identity.url)}
            <p style="margin:26px 0 30px"><a href="${escapeHtml(articleUrl)}" style="background:#d51f3c;color:#ffffff;display:inline-block;${SANS};font-size:16px;font-weight:700;padding:14px 22px;text-decoration:none">Read the full breakdown</a></p>
            <table role="presentation" cellpadding="0" cellspacing="0" style="border-top:1px solid #e4e0d8;width:100%">
              <tr>
                <td width="76" style="padding:22px 14px 0 0;vertical-align:top"><img src="${escapeHtml(headshotUrl)}" alt="Ryan Stulp" width="64" height="64" style="border-radius:50%;display:block;height:64px;width:64px" /></td>
                <td style="padding:22px 0 0;vertical-align:top">
                  <p style="color:#272727;${SANS};font-size:16px;line-height:1.55;margin:0 0 10px">Questions about your own situation? Just hit reply, or call or text me. Happy to walk you through your numbers.</p>
                  <p style="color:#111111;${SANS};font-size:16px;font-weight:700;line-height:1.4;margin:0">Ryan Stulp</p>
                  <p style="color:#5a5a57;${SANS};font-size:14px;line-height:1.5;margin:0">REALTOR® · ${escapeHtml(identity.brokerage)}<br><a href="${escapeHtml(identity.phoneHref)}" style="color:#a9152d;text-decoration:none">${escapeHtml(identity.phoneDisplay)}</a></p>
                </td>
              </tr>
            </table>
          </td></tr>
          <tr><td style="background:#272727;color:#ffffff;padding:26px 34px">
            <p style="font-family:Arial,sans-serif;font-size:15px;font-weight:700;line-height:1.5;margin:0 0 8px">${escapeHtml(identity.licensedName)} · ${escapeHtml(identity.brokerage)}</p>
            <p style="color:#e8e5df;font-family:Arial,sans-serif;font-size:13px;line-height:1.6;margin:0 0 14px">${escapeHtml(identity.address)}<br><a href="mailto:${escapeHtml(identity.email)}" style="color:#ffffff">${escapeHtml(identity.email)}</a> · <a href="${escapeHtml(identity.url)}" style="color:#ffffff">${escapeHtml(identity.url.replace(/^https?:\/\//, ""))}</a></p>
            <p style="color:#c9c5bf;font-family:Arial,sans-serif;font-size:12px;line-height:1.5;margin:0">You are receiving Ryan's Calgary market updates. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#ffffff;text-decoration:underline">Unsubscribe</a>.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  const text = [
    title,
    "",
    excerpt,
    "",
    ...(teaser.opening ? [teaser.opening, ""] : []),
    ...(teaser.topics.length
      ? ["In the full update:", ...teaser.topics.map((topic) => `- ${topic}`), ""]
      : []),
    `Read the full breakdown: ${articleUrl}`,
    "",
    "Questions about your own situation? Just hit reply, or call or text me.",
    `Ryan Stulp, ${identity.phoneDisplay}`,
    "",
    `${identity.licensedName} · ${identity.brokerage}`,
    identity.address,
    identity.email,
    identity.url,
    "",
    "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}",
  ].join("\n");

  return { html, text, articleUrl };
}

export const NEWSLETTER_DELIVERY_LABELS: Record<NewsletterDeliveryStatus, string> = {
  scheduled: "Scheduled",
  sent: "Sent",
  delivered: "Delivered",
  delivery_delayed: "Delayed",
  bounced: "Bounced",
  failed: "Failed",
  suppressed: "Suppressed",
  complained: "Spam complaint",
};

export function newsletterDeliveryDetail(
  type: string,
  data: Record<string, unknown>,
) {
  if (type === "email.bounced") {
    const bounce = data.bounce as { message?: string } | undefined;
    return bounce?.message?.slice(0, 500) ?? null;
  }
  if (type === "email.failed") {
    const failed = data.failed as { reason?: string } | undefined;
    return failed?.reason?.slice(0, 500) ?? null;
  }
  if (type === "email.suppressed") {
    const suppressed = data.suppressed as { message?: string } | undefined;
    return suppressed?.message?.slice(0, 500) ?? null;
  }
  return null;
}

export function deliveryStatusFromWebhook(
  type: string,
): NewsletterDeliveryStatus | null {
  const value = type.replace("email.", "");
  return value in NEWSLETTER_DELIVERY_LABELS
    ? (value as NewsletterDeliveryStatus)
    : null;
}
