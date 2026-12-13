import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { submitLeadEnquiry } from '@/services/leadService';
import { getWhatsAppUrl } from '@/config/siteConfig';
import { cn } from '@/utils/cn';
import {
  FIELD_LIMITS,
  sanitizeTextInput,
  validateIndianPhoneOrInternational,
} from '@/utils/validation';

interface EnquiryFormProps {
  selectedPackage: string;
}

interface FormValues {
  fullName: string;
  businessName: string;
  businessType: string;
  phone: string;
  email: string;
  websiteType: string;
  estimatedBudget: string;
  requirements: string;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const BUSINESS_TYPES = [
  'Small / Medium Business',
  'Restaurant / Cafe',
  'Dental Clinic / Healthcare',
  'Real Estate',
  'Retail / E-Commerce',
  'Startup / Entrepreneur',
  'Other',
];

const WEBSITE_TYPES = [
  'Starter Website',
  'Business Website',
  'E-Commerce Website',
  'Custom / Not Sure',
];

const BUDGET_RANGES = [
  'Under ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000+',
  'Prefer to discuss',
];

const SUBMIT_COOLDOWN_MS = 5000;

export function EnquiryForm({ selectedPackage }: EnquiryFormProps) {
  const formLoadedAtRef = useRef<number>(Date.now());
  const lastSubmitAtRef = useRef<number>(0);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessName: '',
    businessType: '',
    phone: '',
    email: '',
    websiteType: selectedPackage || 'Business Website',
    estimatedBudget: '',
    requirements: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  useEffect(() => {
    if (selectedPackage) {
      setValues((prev) => ({ ...prev, websiteType: selectedPackage }));
    }
  }, [selectedPackage]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!values.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }
    if (!values.businessType) {
      nextErrors.businessType = 'Please select your business type.';
    }
    if (!values.phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (!validateIndianPhoneOrInternational(values.phone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit Indian mobile or international number.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.websiteType) {
      nextErrors.websiteType = 'Please select the website type you need.';
    }
    if (!values.requirements.trim() || values.requirements.trim().length < 10) {
      nextErrors.requirements =
        'Please share a brief description of your requirements (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildContextualWhatsAppUrl = () => {
    if (!values.businessName.trim()) {
      return getWhatsAppUrl();
    }
    const cleanName = sanitizeTextInput(values.fullName || 'a business owner', 60);
    const cleanBiz = sanitizeTextInput(values.businessName, 80);
    const cleanReq = sanitizeTextInput(values.requirements, 180);
    const summary = `Hi Maze Studio, I'm ${cleanName} from ${cleanBiz}. I'm interested in a ${values.websiteType}.${cleanReq ? ` Details: ${cleanReq}` : ''}`;
    return getWhatsAppUrl(summary.slice(0, FIELD_LIMITS.whatsappSummary));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const now = Date.now();
    if (now - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS) {
      setStatus('error');
      setFeedbackMessage('Please wait a few seconds before submitting again.');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    lastSubmitAtRef.current = now;
    setStatus('submitting');
    setFeedbackMessage('');

    const result = await submitLeadEnquiry({
      fullName: values.fullName.trim(),
      businessName: values.businessName.trim(),
      businessType: values.businessType,
      phone: values.phone.trim(),
      email: values.email.trim(),
      websiteType: values.websiteType,
      estimatedBudget: values.estimatedBudget || undefined,
      requirements: values.requirements.trim(),
      honeypot: values.honeypot,
      formLoadedAt: formLoadedAtRef.current,
    });

    if (result.ok) {
      setStatus('success');
      setFeedbackMessage(result.message);
      setValues({
        fullName: '',
        businessName: '',
        businessType: '',
        phone: '',
        email: '',
        websiteType: 'Business Website',
        estimatedBudget: '',
        requirements: '',
        honeypot: '',
      });
    } else {
      setStatus('error');
      setFeedbackMessage(result.message);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-ink focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border-subtle bg-canvas-elevated p-6 shadow-subtle sm:p-8 lg:p-10"
    >
      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-website-hp">Leave this empty</label>
        <input
          id="company-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(e) => handleChange('honeypot', e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Full Name <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            aria-required="true"
            maxLength={FIELD_LIMITS.fullName}
            placeholder="e.g. Karthik Sundaram"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={cn(
              inputBase,
              errors.fullName ? 'border-red-600' : 'border-border-strong'
            )}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Business Name */}
        <div>
          <label
            htmlFor="businessName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Business Name <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="businessName"
            type="text"
            required
            aria-required="true"
            maxLength={FIELD_LIMITS.businessName}
            placeholder="e.g. Verve Dental Care"
            value={values.businessName}
            onChange={(e) => handleChange('businessName', e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? 'businessName-error' : undefined}
            className={cn(
              inputBase,
              errors.businessName ? 'border-red-600' : 'border-border-strong'
            )}
          />
          {errors.businessName && (
            <p id="businessName-error" className="mt-1 text-xs text-red-600">
              {errors.businessName}
            </p>
          )}
        </div>

        {/* Business Type */}
        <div>
          <label
            htmlFor="businessType"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Business Type <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <select
            id="businessType"
            required
            aria-required="true"
            value={values.businessType}
            onChange={(e) => handleChange('businessType', e.target.value)}
            aria-invalid={Boolean(errors.businessType)}
            aria-describedby={errors.businessType ? 'businessType-error' : undefined}
            className={cn(
              inputBase,
              errors.businessType ? 'border-red-600' : 'border-border-strong'
            )}
          >
            <option value="">Select industry</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.businessType && (
            <p id="businessType-error" className="mt-1 text-xs text-red-600">
              {errors.businessType}
            </p>
          )}
        </div>

        {/* Phone / WhatsApp */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Phone / WhatsApp Number{' '}
            <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            aria-required="true"
            maxLength={FIELD_LIMITS.phone}
            placeholder="+91 98765 43210"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={cn(
              inputBase,
              errors.phone ? 'border-red-600' : 'border-border-strong'
            )}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Email Address <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            aria-required="true"
            maxLength={FIELD_LIMITS.email}
            placeholder="you@yourbusiness.com"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={cn(
              inputBase,
              errors.email ? 'border-red-600' : 'border-border-strong'
            )}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Website Type Required */}
        <div>
          <label
            htmlFor="websiteType"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Website Type Required{' '}
            <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <select
            id="websiteType"
            required
            aria-required="true"
            value={values.websiteType}
            onChange={(e) => handleChange('websiteType', e.target.value)}
            aria-invalid={Boolean(errors.websiteType)}
            aria-describedby={errors.websiteType ? 'websiteType-error' : undefined}
            className={cn(
              inputBase,
              errors.websiteType ? 'border-red-600' : 'border-border-strong'
            )}
          >
            {WEBSITE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.websiteType && (
            <p id="websiteType-error" className="mt-1 text-xs text-red-600">
              {errors.websiteType}
            </p>
          )}
        </div>

        {/* Estimated Budget (Optional) */}
        <div className="sm:col-span-2">
          <label
            htmlFor="estimatedBudget"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Estimated Budget{' '}
            <span className="font-normal normal-case text-ink-muted">
              (Optional)
            </span>
          </label>
          <select
            id="estimatedBudget"
            value={values.estimatedBudget}
            onChange={(e) => handleChange('estimatedBudget', e.target.value)}
            className={cn(inputBase, 'border-border-strong')}
          >
            <option value="">Select an estimated budget range</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        {/* Project Requirements */}
        <div className="sm:col-span-2">
          <label
            htmlFor="requirements"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Project Requirements{' '}
            <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <textarea
            id="requirements"
            rows={4}
            required
            aria-required="true"
            maxLength={FIELD_LIMITS.requirements}
            placeholder="Tell us about your business, pages or features you need, and whether you already have a domain or existing website..."
            value={values.requirements}
            onChange={(e) => handleChange('requirements', e.target.value)}
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={errors.requirements ? 'requirements-error' : undefined}
            className={cn(
              inputBase,
              errors.requirements ? 'border-red-600' : 'border-border-strong'
            )}
          />
          {errors.requirements && (
            <p id="requirements-error" className="mt-1 text-xs text-red-600">
              {errors.requirements}
            </p>
          )}
        </div>
      </div>

      {/* Feedback Banners */}
      {status === 'success' && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <p>{feedbackMessage}</p>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-6 flex flex-col gap-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <p>{feedbackMessage}</p>
          </div>
          <a
            href={buildContextualWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-8 inline-flex items-center gap-1 text-xs font-semibold text-accent underline underline-offset-4"
          >
            <span>Send these details via WhatsApp instead</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-muted">
          No spam. We respond with practical ideas and a clear quotation.
        </p>
        <Button
          type="submit"
          variant="accent"
          size="lg"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Request Free Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
