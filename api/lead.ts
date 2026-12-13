// Vercel Serverless Function — keeps RESEND_API_KEY 100% server-side.
// Never prefix this key with VITE_ in Vercel Environment Variables.

interface VercelRequestLike {
  method?: string;
  body?: unknown;
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

declare const process: {
  env: Record<string, string | undefined>;
};

const RESEND_EMAILS_URL = 'https://api.resend.com/emails';
const DEFAULT_TO_EMAIL = 'studios.mazikeen@gmail.com';
const DEFAULT_FROM_EMAIL = 'Maze Studio <onboarding@resend.dev>';
const UPSTREAM_TIMEOUT_MS = 10000;

function sanitizeField(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(
  req: VercelRequestLike,
  res: VercelResponseLike
): Promise<void> {
  const startedAt = Date.now();
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    console.warn(JSON.stringify({ event: 'lead_method_not_allowed', method: req.method }));
    res.status(405).json({ success: false, message: 'Method not allowed.' });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    console.error(JSON.stringify({ event: 'lead_missing_server_key' }));
    res.status(503).json({
      success: false,
      message: 'Enquiry service is not configured on the server.',
    });
    return;
  }

  const rawBody =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body) as Record<string, unknown>;
          } catch {
            return null;
          }
        })()
      : (req.body as Record<string, unknown> | null | undefined);

  if (!rawBody || typeof rawBody !== 'object') {
    console.warn(JSON.stringify({ event: 'lead_invalid_payload' }));
    res.status(400).json({ success: false, message: 'Invalid request payload.' });
    return;
  }

  // Server-side honeypot check
  if (typeof rawBody.botcheck === 'string' && rawBody.botcheck.trim().length > 0) {
    console.warn(JSON.stringify({ event: 'lead_spam_honeypot' }));
    res.status(400).json({ success: false, message: 'Spam check failed.' });
    return;
  }

  const name = sanitizeField(rawBody.name, 100);
  const businessName = sanitizeField(rawBody.business_name, 120);
  const businessType = sanitizeField(rawBody.business_type, 80);
  const phone = sanitizeField(rawBody.phone, 20);
  const email = sanitizeField(rawBody.email, 160);
  const websiteType = sanitizeField(rawBody.website_type, 80);
  const estimatedBudget = sanitizeField(rawBody.estimated_budget, 60) || 'Not specified';
  const message = sanitizeField(rawBody.message, 2000);
  const subject =
    sanitizeField(rawBody.subject, 200) ||
    `New Website Enquiry — ${businessName || name}`;

  if (!name || !businessName || !phone || !email || !message) {
    console.warn(
      JSON.stringify({
        event: 'lead_missing_required_fields',
        hasName: Boolean(name),
        hasBusinessName: Boolean(businessName),
        hasPhone: Boolean(phone),
        hasEmail: Boolean(email),
        hasMessage: Boolean(message),
      })
    );
    res.status(400).json({
      success: false,
      message: 'Missing required enquiry fields.',
    });
    return;
  }

  const toEmail = process.env.LEAD_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const textBody = [
    `New Website Enquiry — Maze Studio`,
    ``,
    `Name: ${name}`,
    `Business Name: ${businessName}`,
    `Business Type: ${businessType || 'Not specified'}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Package / Website Type: ${websiteType || 'Not specified'}`,
    `Estimated Budget: ${estimatedBudget}`,
    ``,
    `Project Requirements:`,
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111113; max-width: 600px; margin: 0 auto; padding: 24px;">
      <h2 style="margin: 0 0 16px; font-size: 20px;">New Website Enquiry — Maze Studio</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #52525B; width: 170px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #52525B;"><strong>Business Name</strong></td><td style="padding: 8px 0;">${escapeHtml(businessName)}</td></tr>
        <tr><td style="padding: 8px 0; color: #52525B;"><strong>Business Type</strong></td><td style="padding: 8px 0;">${escapeHtml(businessType || 'Not specified')}</td></tr>
        <tr><td style="padding: 8px 0; color: #52525B;"><strong>Phone</strong></td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 8px 0; color: #52525B;"><strong>Email</strong></td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px 0; color: #52525B;"><strong>Website Type</strong></td><td style="padding: 8px 0;">${escapeHtml(websiteType || 'Not specified')}</td></tr>
        <tr><td style="padding: 8px 0; color: #52525B;"><strong>Estimated Budget</strong></td><td style="padding: 8px 0;">${escapeHtml(estimatedBudget)}</td></tr>
      </table>
      <div style="margin-top: 20px; padding: 16px; background: #F7F6F2; border-radius: 10px;">
        <p style="margin: 0 0 8px; font-weight: 600; font-size: 13px; color: #52525B;">PROJECT REQUIREMENTS</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetch(RESEND_EMAILS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: controller.signal,
    });

    const contentType = upstream.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? ((await upstream.json()) as { id?: string; message?: string; name?: string })
      : null;

    if (!upstream.ok || !data?.id) {
      console.error(
        JSON.stringify({
          event: 'lead_upstream_error',
          provider: 'resend',
          upstreamStatus: upstream.status,
          upstreamContentType: contentType,
          upstreamErrorName: typeof data?.name === 'string' ? data.name : null,
          upstreamMessage: typeof data?.message === 'string' ? data.message.slice(0, 140) : null,
          durationMs: Date.now() - startedAt,
        })
      );
      res.status(502).json({
        success: false,
        message: 'Unable to forward enquiry right now. Please try WhatsApp.',
      });
      return;
    }

    console.info(
      JSON.stringify({
        event: 'lead_forwarded_success',
        provider: 'resend',
        upstreamStatus: upstream.status,
        durationMs: Date.now() - startedAt,
      })
    );
    res.status(200).json({ success: true });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    console.error(
      JSON.stringify({
        event: isAbort ? 'lead_upstream_timeout' : 'lead_upstream_exception',
        provider: 'resend',
        durationMs: Date.now() - startedAt,
      })
    );
    res.status(504).json({
      success: false,
      message: 'Enquiry service timed out. Please try again or reach us on WhatsApp.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
