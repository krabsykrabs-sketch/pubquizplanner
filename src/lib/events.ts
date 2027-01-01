import { query } from './db';

export type EventType =
  | 'page_view'
  | 'quiz_generated'
  | 'present_slides'
  | 'download_slides'
  | 'download_answer_sheet'
  | 'download_cheat_sheet'
  | 'download_category_pdf'
  | 'question_report'
  | 'quiz_purpose'
  | 'generator_action'
  | 'qr_scan';

export const EVENT_TYPES: EventType[] = [
  'page_view',
  'quiz_generated',
  'present_slides',
  'download_slides',
  'download_answer_sheet',
  'download_cheat_sheet',
  'download_category_pdf',
  'question_report',
  'quiz_purpose',
  'generator_action',
  'qr_scan',
];

const SESSION_ID_RE = /^[a-zA-Z0-9-]{8,40}$/;

export function sanitizeSessionId(value: unknown): string | null {
  return typeof value === 'string' && SESSION_ID_RE.test(value) ? value : null;
}

/**
 * Insert an analytics event. Never throws — analytics must not break the
 * feature that emits it.
 */
export async function logEvent(
  type: EventType,
  fields: {
    path?: string | null;
    referrer?: string | null;
    sessionId?: string | null;
    meta?: Record<string, unknown> | null;
  } = {}
): Promise<void> {
  try {
    await query(
      `INSERT INTO events (event_type, path, referrer, session_id, meta)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        type,
        fields.path?.slice(0, 500) ?? null,
        fields.referrer?.slice(0, 500) ?? null,
        sanitizeSessionId(fields.sessionId),
        fields.meta ? JSON.stringify(fields.meta) : null,
      ]
    );
  } catch {
    // swallow — see docstring
  }
}

/** Set the resolved country on a visit's recent page views. Never throws. */
export async function setVisitCountry(sessionId: string, country: string): Promise<void> {
  try {
    await query(
      `UPDATE events SET meta = coalesce(meta, '{}'::jsonb) || jsonb_build_object('country', $2::text)
       WHERE session_id = $1 AND event_type = 'page_view' AND created_at > now() - interval '1 hour'`,
      [sessionId, country]
    );
  } catch {
    // swallow — analytics must not break the page
  }
}
