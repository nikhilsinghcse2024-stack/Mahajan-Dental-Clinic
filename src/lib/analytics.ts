export type AnalyticsEventName =
  | 'cta_book_click'
  | 'cta_call_click'
  | 'cta_whatsapp_click'
  | 'treatment_book_click'
  | 'doctor_book_click'
  | 'planner_generate'
  | 'planner_book_click'
  | 'appointment_submit_success'
  | 'directions_click'
  | 'large_text_toggle';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __clinicTrackCallback?: (event: string, payload?: Record<string, unknown>) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload?: Record<string, unknown>
): void {
  try {
    if (typeof window === 'undefined') return;
    const entry = {
      event: eventName,
      timestamp: new Date().toISOString(),
      ...payload,
    };
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(entry);
    }
    if (typeof window.__clinicTrackCallback === 'function') {
      window.__clinicTrackCallback(eventName, payload);
    }
  } catch {
    // Analytics must never interrupt user interactions
  }
}
