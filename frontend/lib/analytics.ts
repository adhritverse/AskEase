export type AnalyticsEventName =
  | "hostel_search_initiated"
  | "location_selected"
  | "filter_applied"
  | "hostel_viewed"
  | "hostel_shortlisted"
  | "hostel_enquiry_initiated"
  | "whatsapp_clicked"
  | "contact_form_submitted"
  | "waitlist_registration"
  | "explore_hostels_cta_clicked";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;

  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
  );

  if (typeof window.gtag === "function") {
    window.gtag("event", event, cleanParams);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...cleanParams });
  }
}
