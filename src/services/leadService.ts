import { siteConfig } from '@/config/siteConfig';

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
  reason?: 'not_configured' | 'spam_detected' | 'network_error';
  message: string;
}

const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit';

export async function submitLeadEnquiry(
  payload: LeadEnquiryPayload
): Promise<LeadSubmissionResult> {
  // 1. Honeypot spam protection
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      ok: false,
      reason: 'spam_detected',
      message: 'Submission blocked by spam protection.',
    };
  }

  // 2. Minimum interaction time check (blocks instant automated bot posts)
  if (payload.formLoadedAt && Date.now() - payload.formLoadedAt < 1200) {
    return {
      ok: false,
      reason: 'spam_detected',
      message: 'Please take a moment to complete the form before submitting.',
    };
  }

  const customEndpoint =
    import.meta.env.VITE_LEAD_FORM_ENDPOINT?.trim() ||
    siteConfig.api.leadFormEndpoint?.trim();
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!customEndpoint && !web3FormsKey) {
    return {
      ok: false,
      reason: 'not_configured',
      message:
        'Enquiry form service is not configured yet. Add VITE_LEAD_FORM_ENDPOINT (Formspree) or VITE_WEB3FORMS_ACCESS_KEY (Web3Forms) to .env.local, or message us directly on WhatsApp.',
    };
  }

  const structuredBody = {
    name: payload.fullName,
    business_name: payload.businessName,
    business_type: payload.businessType,
    phone: payload.phone,
    email: payload.email,
    website_type: payload.websiteType,
    estimated_budget: payload.estimatedBudget || 'Not specified',
    message: payload.requirements,
    subject: `New Website Enquiry — ${payload.businessName} (${payload.websiteType})`,
  };

  try {
    if (customEndpoint) {
      const response = await fetch(customEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(structuredBody),
      });

      if (!response.ok) {
        return {
          ok: false,
          reason: 'network_error',
          message:
            'We could not submit your enquiry right now. Please try again or reach us on WhatsApp.',
        };
      }

      return {
        ok: true,
        message:
          'Thank you! Your enquiry has been received. We will review your requirements and get back to you with ideas and a quotation.',
      };
    }

    // Web3Forms submission
    const response = await fetch(WEB3FORMS_SUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        from_name: `${siteConfig.agency.name} Enquiry Form`,
        botcheck: '',
        ...structuredBody,
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };
    if (!response.ok || !data.success) {
      return {
        ok: false,
        reason: 'network_error',
        message:
          data.message ||
          'We could not submit your enquiry right now. Please try WhatsApp instead.',
      };
    }

    return {
      ok: true,
      message:
        'Thank you! Your enquiry has been received. We will review your requirements and get back to you with ideas and a quotation.',
    };
  } catch {
    return {
      ok: false,
      reason: 'network_error',
      message:
        'Network error while sending your enquiry. Please check your connection or message us on WhatsApp.',
    };
  }
}
