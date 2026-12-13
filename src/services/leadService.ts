import { siteConfig } from '@/config/siteConfig';
import { createCorrelationId, logger } from '@/utils/logger';
import {
  FIELD_LIMITS,
  isAllowedSubmissionEndpoint,
  sanitizeTextInput,
} from '@/utils/validation';

export interface LeadEnquiryPayload {
  fullName: string;
  businessName: string;
  businessType: string;
  phone: string;
  email: string;
  websiteType: string;
  estimatedBudget?: string;
  requirements: string;
  honeypot?: string;
  formLoadedAt?: number;
}

export interface LeadSubmissionResult {
  ok: boolean;
  reason?:
    | 'not_configured'
    | 'invalid_endpoint'
    | 'spam_detected'
    | 'timeout'
    | 'network_error';
  message: string;
  correlationId: string;
}

const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 10000;

async function safeParseJson(
  response: Response
): Promise<{ success?: boolean; message?: string } | null> {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return null;
  }
  try {
    return (await response.json()) as { success?: boolean; message?: string };
  } catch {
    return null;
  }
}

export async function submitLeadEnquiry(
  payload: LeadEnquiryPayload
): Promise<LeadSubmissionResult> {
  const correlationId = createCorrelationId();
  const startedAt = Date.now();

  // 1. Honeypot spam protection
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    logger.warn('Lead enquiry blocked by honeypot guard', {
      correlationId,
      operation: 'submit_lead_enquiry',
      category: 'spam_honeypot',
    });
    return {
      ok: false,
      reason: 'spam_detected',
      correlationId,
      message: 'Submission blocked by spam protection.',
    };
  }

  // 2. Minimum interaction time check (blocks instant automated bot posts)
  if (payload.formLoadedAt && Date.now() - payload.formLoadedAt < 1200) {
    logger.warn('Lead enquiry blocked by timing guard', {
      correlationId,
      operation: 'submit_lead_enquiry',
      category: 'spam_timing',
    });
    return {
      ok: false,
      reason: 'spam_detected',
      correlationId,
      message: 'Please take a moment to complete the form before submitting.',
    };
  }

  const customEndpoint =
    import.meta.env.VITE_LEAD_FORM_ENDPOINT?.trim() ||
    siteConfig.api.leadFormEndpoint?.trim();
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!customEndpoint && !web3FormsKey) {
    logger.warn('Lead enquiry attempted without configured form provider', {
      correlationId,
      operation: 'submit_lead_enquiry',
      category: 'not_configured',
    });
    return {
      ok: false,
      reason: 'not_configured',
      correlationId,
      message:
        'Enquiry form service is not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY in your environment variables or message us directly on WhatsApp.',
    };
  }

  if (customEndpoint && !isAllowedSubmissionEndpoint(customEndpoint)) {
    logger.error('Rejected insecure or malformed lead form endpoint', {
      correlationId,
      operation: 'submit_lead_enquiry',
      category: 'invalid_endpoint',
    });
    return {
      ok: false,
      reason: 'invalid_endpoint',
      correlationId,
      message:
        'Form configuration error: endpoint must use HTTPS. Please contact us via WhatsApp.',
    };
  }

  const sanitizedBusinessName = sanitizeTextInput(
    payload.businessName,
    FIELD_LIMITS.businessName
  );
  const sanitizedWebsiteType = sanitizeTextInput(payload.websiteType, 80);

  const structuredBody = {
    name: sanitizeTextInput(payload.fullName, FIELD_LIMITS.fullName),
    business_name: sanitizedBusinessName,
    business_type: sanitizeTextInput(payload.businessType, 80),
    phone: sanitizeTextInput(payload.phone, FIELD_LIMITS.phone),
    email: sanitizeTextInput(payload.email, FIELD_LIMITS.email),
    website_type: sanitizedWebsiteType,
    estimated_budget: payload.estimatedBudget
      ? sanitizeTextInput(payload.estimatedBudget, 60)
      : 'Not specified',
    message: sanitizeTextInput(payload.requirements, FIELD_LIMITS.requirements),
    subject: `New Website Enquiry — ${sanitizedBusinessName} (${sanitizedWebsiteType})`,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    if (customEndpoint) {
      const response = await fetch(customEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(structuredBody),
        signal: controller.signal,
      });

      const durationMs = Date.now() - startedAt;

      if (!response.ok) {
        logger.error('Custom lead endpoint returned non-OK status', {
          correlationId,
          operation: 'submit_lead_enquiry',
          provider: 'custom_endpoint',
          status: response.status,
          durationMs,
        });
        return {
          ok: false,
          reason: 'network_error',
          correlationId,
          message:
            'We could not submit your enquiry right now. Please try again or reach us on WhatsApp.',
        };
      }

      logger.info('Lead enquiry submitted successfully', {
        correlationId,
        operation: 'submit_lead_enquiry',
        provider: 'custom_endpoint',
        status: response.status,
        durationMs,
      });

      return {
        ok: true,
        correlationId,
        message:
          'Thank you! Your enquiry has been received. We will review your requirements and get back to you with ideas and a quotation.',
      };
    }

    // Direct Web3Forms submission (browser-native, works with free tier & domain allowlist)
    const response = await fetch(WEB3FORMS_SUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        from_name: `${siteConfig.agency.name} Enquiry Form`,
        replyto: structuredBody.email,
        botcheck: '',
        ...structuredBody,
      }),
      signal: controller.signal,
    });

    const durationMs = Date.now() - startedAt;
    const data = await safeParseJson(response);

    if (!response.ok || !data?.success) {
      logger.error('Web3Forms submission failed', {
        correlationId,
        operation: 'submit_lead_enquiry',
        provider: 'web3forms',
        status: response.status,
        durationMs,
      });
      return {
        ok: false,
        reason: 'network_error',
        correlationId,
        message:
          'We could not submit your enquiry right now. Please try again or reach us on WhatsApp.',
      };
    }

    logger.info('Lead enquiry submitted successfully', {
      correlationId,
      operation: 'submit_lead_enquiry',
      provider: 'web3forms',
      status: response.status,
      durationMs,
    });

    return {
      ok: true,
      correlationId,
      message:
        'Thank you! Your enquiry has been received. We will review your requirements and get back to you with ideas and a quotation.',
    };
  } catch (error) {
    const durationMs = Date.now() - startedAt;
    const isTimeout = error instanceof Error && error.name === 'AbortError';

    logger.error(
      isTimeout ? 'Lead enquiry request timed out' : 'Lead enquiry network failure',
      {
        correlationId,
        operation: 'submit_lead_enquiry',
        category: isTimeout ? 'timeout' : 'network_error',
        durationMs,
      }
    );

    return {
      ok: false,
      reason: isTimeout ? 'timeout' : 'network_error',
      correlationId,
      message: isTimeout
        ? 'The request timed out. Please check your connection and try again, or message us on WhatsApp.'
        : 'Network error while sending your enquiry. Please check your connection or message us on WhatsApp.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
