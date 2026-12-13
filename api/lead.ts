// Vercel Serverless Function — keeps WEB3FORMS_ACCESS_KEY 100% server-side.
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

const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit';
const UPSTREAM_TIMEOUT_MS = 10000;

function sanitizeField(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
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

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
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

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetch(WEB3FORMS_SUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: 'Maze Studio Enquiry Form',
        botcheck: '',
        name,
        business_name: businessName,
        business_type: businessType,
        phone,
        email,
        website_type: websiteType,
        estimated_budget: estimatedBudget,
        message,
        subject,
      }),
      signal: controller.signal,
    });

    const contentType = upstream.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? ((await upstream.json()) as { success?: boolean; message?: string })
      : null;

    if (!upstream.ok || !data?.success) {
      console.error(
        JSON.stringify({
          event: 'lead_upstream_error',
          upstreamStatus: upstream.status,
          upstreamContentType: contentType,
          upstreamSuccess: data?.success ?? null,
          upstreamMessage: typeof data?.message === 'string' ? data.message.slice(0, 120) : null,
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
