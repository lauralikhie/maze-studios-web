export const FIELD_LIMITS = {
  fullName: 100,
  businessName: 120,
  phone: 20,
  email: 160,
  requirements: 2000,
  whatsappSummary: 400,
} as const;

export function validateIndianPhoneOrInternational(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  const indianMobile = /^(?:\+?91|0)?[6-9]\d{9}$/;
  const generalIntl = /^\+[1-9]\d{7,14}$/;
  return indianMobile.test(cleaned) || generalIntl.test(cleaned);
}

export function sanitizeTextInput(value: string, maxLength: number): string {
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function isAllowedSubmissionEndpoint(endpoint: string): boolean {
  const trimmed = endpoint.trim();
  if (!trimmed) return false;
  // Allow relative same-origin API paths (e.g. future /api/leads)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
