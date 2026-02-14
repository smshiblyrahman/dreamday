/**
 * DreamDay shared utility functions
 */

/** Generate a short unique ID (e.g. for order numbers) */
export function generateShortId(prefix = ''): string {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return prefix ? `${prefix}-${t}${r}` : `${t}${r}`;
}

/** BD phone format: +880XXXXXXXXXX */
export const BD_PHONE_REGEX = /^(\+880|880|0)?1[3-9]\d{8}$/;

export function normalizeBdPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('1')) return `+880${digits}`;
  if (digits.length === 11 && digits.startsWith('880')) return `+${digits}`;
  return phone.startsWith('+') ? phone : `+880${digits.slice(-10)}`;
}

/** Cursor-based pagination helper */
export function getCursorLimit(limit?: number, max = 100): number {
  const n = Number(limit) || 20;
  return Math.min(Math.max(1, n), max);
}
