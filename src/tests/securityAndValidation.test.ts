import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  redactSensitiveData,
  sanitizeLogString,
  createCorrelationId,
} from '@/utils/logger';
import {
  validateIndianPhoneOrInternational,
  isAllowedSubmissionEndpoint,
  sanitizeTextInput,
} from '@/utils/validation';
import { submitLeadEnquiry } from '@/services/leadService';

describe('Logging Security & Redaction', () => {
  it('masks sensitive keys recursively including nested objects', () => {
    const redacted = redactSensitiveData({
      access_key: 'super-secret-key',
      email: 'client@example.com',
      phone: '+919876543210',
      nested: {
        password: '123',
        authorization: 'Bearer abc',
        status: 200,
      },
    }) as Record<string, unknown>;

    expect(redacted.access_key).toBe('[REDACTED]');
    expect(redacted.email).toBe('[REDACTED]');
    expect(redacted.phone).toBe('[REDACTED]');
    expect((redacted.nested as Record<string, unknown>).password).toBe('[REDACTED]');
    expect((redacted.nested as Record<string, unknown>).authorization).toBe('[REDACTED]');
    expect((redacted.nested as Record<string, unknown>).status).toBe(200);
  });

  it('strips CR/LF characters to prevent log injection', () => {
    const cleaned = sanitizeLogString('ok\nlevel=ERROR forged=true\r\n');
    expect(cleaned).not.toContain('\n');
    expect(cleaned).not.toContain('\r');
  });

  it('generates alphanumeric correlation IDs', () => {
    const id = createCorrelationId();
    expect(id).toMatch(/^[a-zA-Z0-9]{8,}$/);
  });
});

describe('Input & Endpoint Validation', () => {
  it('validates Indian mobile and international numbers accurately', () => {
    expect(validateIndianPhoneOrInternational('+91 98765 43210')).toBe(true);
    expect(validateIndianPhoneOrInternational('9876543210')).toBe(true);
    expect(validateIndianPhoneOrInternational('09876543210')).toBe(true);
    expect(validateIndianPhoneOrInternational('12345')).toBe(false);
    expect(validateIndianPhoneOrInternational('5123456789')).toBe(false);
  });

  it('only allows HTTPS or relative same-origin endpoints', () => {
    expect(isAllowedSubmissionEndpoint('https://formspree.io/f/abc123')).toBe(true);
    expect(isAllowedSubmissionEndpoint('/api/leads')).toBe(true);
    expect(isAllowedSubmissionEndpoint('http://insecure.example.com/submit')).toBe(false);
    expect(isAllowedSubmissionEndpoint('javascript:alert(1)')).toBe(false);
    expect(isAllowedSubmissionEndpoint('//evil.com/steal')).toBe(false);
  });

  it('truncates and strips control chars from text input', () => {
    const out = sanitizeTextInput('  Hello\x00World  ', 5);
    expect(out).toBe('Hello');
  });
});

describe('leadService Reliability & Spam Guards', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('blocks honeypot bot submissions', async () => {
    const res = await submitLeadEnquiry({
      fullName: 'Bot',
      businessName: 'Spam Co',
      businessType: 'Other',
      phone: '9876543210',
      email: 'bot@example.com',
      websiteType: 'Starter Website',
      requirements: 'Automated spam message',
      honeypot: 'http://spam.example',
    });
    expect(res.ok).toBe(false);
    expect(res.reason).toBe('spam_detected');
  });

  it('blocks instant automated submissions under timing threshold', async () => {
    const res = await submitLeadEnquiry({
      fullName: 'Fast Bot',
      businessName: 'Spam Co',
      businessType: 'Other',
      phone: '9876543210',
      email: 'bot@example.com',
      websiteType: 'Starter Website',
      requirements: 'Instant bot post',
      formLoadedAt: Date.now(),
    });
    expect(res.ok).toBe(false);
    expect(res.reason).toBe('spam_detected');
  });

  it('rejects insecure http:// custom endpoints', async () => {
    vi.stubEnv('VITE_LEAD_FORM_ENDPOINT', 'http://insecure.example.com/leads');
    const res = await submitLeadEnquiry({
      fullName: 'Karthik',
      businessName: 'Verve Care',
      businessType: 'Dental Clinic / Healthcare',
      phone: '9876543210',
      email: 'karthik@example.com',
      websiteType: 'Business Website',
      requirements: 'Need a 5-page clinic website',
      formLoadedAt: Date.now() - 5000,
    });
    expect(res.ok).toBe(false);
    expect(res.reason).toBe('invalid_endpoint');
  });

  it('handles timeout/AbortError gracefully without crashing', async () => {
    const abortErr = new Error('The operation was aborted');
    abortErr.name = 'AbortError';
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(abortErr);

    const res = await submitLeadEnquiry({
      fullName: 'Karthik',
      businessName: 'Verve Care',
      businessType: 'Dental Clinic / Healthcare',
      phone: '9876543210',
      email: 'karthik@example.com',
      websiteType: 'Business Website',
      requirements: 'Need a 5-page clinic website',
      formLoadedAt: Date.now() - 5000,
    });
    expect(res.ok).toBe(false);
    expect(res.reason).toBe('timeout');
    expect(res.correlationId).toBeTruthy();
  });

  it('reports not_configured when /api/lead returns 503', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: false }), {
        status: 503,
        headers: { 'content-type': 'application/json' },
      })
    );

    const res = await submitLeadEnquiry({
      fullName: 'Karthik',
      businessName: 'Verve Care',
      businessType: 'Dental Clinic / Healthcare',
      phone: '9876543210',
      email: 'karthik@example.com',
      websiteType: 'Business Website',
      requirements: 'Need a 5-page clinic website',
      formLoadedAt: Date.now() - 5000,
    });
    expect(res.ok).toBe(false);
    expect(res.reason).toBe('not_configured');
  });

  it('posts to /api/lead without any access_key in the browser payload', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    );

    const res = await submitLeadEnquiry({
      fullName: 'Karthik',
      businessName: 'Verve Care',
      businessType: 'Dental Clinic / Healthcare',
      phone: '9876543210',
      email: 'karthik@example.com',
      websiteType: 'Business Website',
      requirements: 'Need a 5-page clinic website',
      formLoadedAt: Date.now() - 5000,
    });
    expect(res.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('/api/lead');
    expect(String(init?.body)).not.toContain('access_key');
  });
});
