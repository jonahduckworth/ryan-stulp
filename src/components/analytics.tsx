"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import {
  INTERNAL_TRAFFIC_STORAGE_KEY,
  internalAnalyticsPath,
  isAdminPath,
  linkAnalyticsEvent,
} from "@/lib/analytics";

type InternalState = "internal" | "visitor" | "unknown";

function readInternalState(): InternalState {
  try {
    return window.localStorage.getItem(INTERNAL_TRAFFIC_STORAGE_KEY) === "1"
      ? "internal"
      : "visitor";
  } catch {
    return "visitor";
  }
}

// Server render has no storage, so GA stays off until the browser is checked.
const readServerState = (): InternalState => "unknown";
const subscribe = () => () => {};

function markInternal(measurementId: string | undefined) {
  try {
    window.localStorage.setItem(INTERNAL_TRAFFIC_STORAGE_KEY, "1");
  } catch {
    // Storage can be blocked; the admin-path check below still applies.
  }
  // GA's documented opt-out: stops hits if gtag already loaded this session.
  if (measurementId) {
    const flags = window as unknown as Record<string, unknown>;
    flags[`ga-disable-${measurementId}`] = true;
  }
}

export function Analytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const onAdmin = isAdminPath(usePathname());
  const stored = useSyncExternalStore(
    subscribe,
    readInternalState,
    readServerState,
  );

  useEffect(() => {
    // Any browser that opens /admin is Ryan's own; keep it out of GA from then on.
    if (onAdmin || stored === "internal") markInternal(measurementId);
  }, [onAdmin, stored, measurementId]);

  const enabled = Boolean(measurementId) && !onAdmin && stored === "visitor";

  useEffect(() => {
    if (!enabled) return;
    const trackClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      const explicitEvent = link.dataset.analyticsEvent;
      const href = link.getAttribute("href") || "";
      const eventName = linkAnalyticsEvent({
        href,
        explicitEvent,
        isCta: link.classList.contains("button"),
      });
      if (!eventName) return;
      const analyticsLocation =
        link.dataset.analyticsLocation ||
        link.closest<HTMLElement>("[data-analytics-location]")?.dataset
          .analyticsLocation;
      const linkText = (link.dataset.analyticsLabel || link.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80);
      window.gtag?.("event", eventName, {
        link_path: internalAnalyticsPath(href),
        link_text: linkText || undefined,
        link_location: analyticsLocation,
      });
    };
    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${measurementId}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
