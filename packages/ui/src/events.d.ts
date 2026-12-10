// File: packages/ui/src/events.d.ts
// Types for the shared oc-* event helper (detail.reason, detail.source, detail.cancel()).

export type OcEventSource = "user" | "api" | "system" | "agent";

export interface OcEventDetail {
  reason: string;
  source: OcEventSource;
  cancel(): void;
  [key: string]: unknown;
}

export const OC_EVENT_SOURCES: readonly OcEventSource[];
export const OC_EVENT_REASONS: readonly string[];

/** Dispatches an oc-* event whose detail carries reason, source and cancel(). */
export function emitOcEvent(
  target: EventTarget & { ownerDocument?: Document | null },
  name: string,
  detail?: Record<string, unknown> | null,
  options?: { reason?: string; source?: OcEventSource; cancelable?: boolean; bubbles?: boolean },
): CustomEvent<OcEventDetail>;
