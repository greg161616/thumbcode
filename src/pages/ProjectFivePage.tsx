import { AlertCircle, Check, CheckCircle2, Copy, MessageCircle, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const packageInclusions = [
  'Customized website design',
  'Up to five pages',
  'Responsive mobile-friendly layout',
  'Business information',
  'Product or service showcase',
  'Social media integration',
  'Customer inquiry section',
  'Basic SEO setup',
  'Two rounds of revisions',
  'Thirty days of basic post-launch support',
];

const campaignTerms = [
  'Limited to five selected businesses.',
  'Development fees are waived.',
  'Domain and hosting expenses may be separate.',
  'Advanced functionalities are not included.',
  'Additional revisions and ongoing maintenance may require separate fees.',
  'Applicants must provide their business information and required content.',
  'Selected businesses must agree to portfolio showcasing and be invited to provide honest feedback.',
  'Submitting an application does not guarantee selection.',
];

interface ApplicationFormState {
  fullName: string;
  businessName: string;
  businessCategory: string;
  businessLocation: string;
  email: string;
  contactNumber: string;
  facebookPageUrl: string;
  existingWebsite: string;
  businessDescription: string;
  whyWebsite: string;
  requiredFeatures: string;
  consent: boolean;
}

const initialForm: ApplicationFormState = {
  fullName: '',
  businessName: '',
  businessCategory: '',
  businessLocation: '',
  email: '',
  contactNumber: '',
  facebookPageUrl: '',
  existingWebsite: '',
  businessDescription: '',
  whyWebsite: '',
  requiredFeatures: '',
  consent: false,
};

export function ProjectFivePage() {
  useDocumentMeta({
    title: 'Project Five | Thumbcode',
    description:
      'Your Business. Your Website. Zero Development Fees. Apply for Thumbcode Project Five—five selected businesses receive professional website development.',
    path: '/project-five',
  });

  const [form, setForm] = useState<ApplicationFormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationFormState, string>>>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof ApplicationFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.businessName.trim()) next.businessName = 'Business name is required.';
    if (!form.businessCategory.trim()) next.businessCategory = 'Business category is required.';
    if (!form.businessLocation.trim()) next.businessLocation = 'Business location is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.contactNumber.trim()) next.contactNumber = 'Contact number is required.';
    if (!form.businessDescription.trim()) {
      next.businessDescription = 'Please describe your business.';
    }
    if (!form.whyWebsite.trim()) {
      next.whyWebsite = 'Please share why your business needs a website.';
    }
    if (!form.consent) {
      next.consent = 'You must agree to the Project Five terms to apply.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildApplicationSummary = () => {
    return [
      'PROJECT FIVE APPLICATION — THUMBCODE',
      `Full Name: ${form.fullName}`,
      `Business Name: ${form.businessName}`,
      `Category: ${form.businessCategory}`,
      `Location: ${form.businessLocation}`,
      `Email: ${form.email}`,
      `Contact Number: ${form.contactNumber}`,
      `Facebook Page: ${form.facebookPageUrl || 'N/A'}`,
      `Existing Website: ${form.existingWebsite || 'None'}`,
      `Business Description: ${form.businessDescription}`,
      `Why We Need a Website: ${form.whyWebsite}`,
      `Required Features: ${form.requiredFeatures || 'Standard 5-page business website'}`,
    ].join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitNotice(null);
    if (!validate()) return;

    if (siteConfig.projectFive.applicationFormUrl) {
      try {
        const res = await fetch(siteConfig.projectFive.applicationFormUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Form endpoint returned an error.');
        }
        setSubmitNotice('Your application was submitted through our configured form service.');
        setGeneratedMessage(null);
        return;
      } catch {
        setSubmitNotice(
          'External form submission failed. You can copy your prepared application below and send it via Messenger instead.'
        );
      }
    }

    setGeneratedMessage(buildApplicationSummary());
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    await navigator.clipboard.writeText(generatedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-[#27232F] bg-[#09090B] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/60 focus:border-[#8B5CF6] focus:outline-none';

  return (
    <Layout>
      <section className="pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3.5 py-1 font-mono text-xs font-medium text-[#C4B5FD]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.projectFive.campaignName} • {siteConfig.projectFive.availableSlots} of{' '}
              {siteConfig.projectFive.totalSlots} Slots Available
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Your Business. Your Website. Zero Development Fees.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Project Five aims to help five selected businesses establish their digital presence
              while building meaningful partnerships and expanding the Thumbcode portfolio.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Inclusions & Terms */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#27232F] bg-[#121016]/85 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#F5F5F5]">
                What&apos;s Included in the Free Package
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm text-[#F5F5F5]">
                {packageInclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#27232F] bg-[#121016]/85 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#F5F5F5]">
                Campaign Terms &amp; Eligibility
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {campaignTerms.map((term) => (
                  <li key={term} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Application Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#27232F] bg-[#121016]/90 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#F5F5F5]">
                Project Five Application
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Complete the form below to prepare your application.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p5-fullName" className="block text-xs font-medium text-[#F5F5F5]">
                      Full Name *
                    </label>
                    <input
                      id="p5-fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass}
                      placeholder="Juan Dela Cruz"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="p5-businessName" className="block text-xs font-medium text-[#F5F5F5]">
                      Business Name *
                    </label>
                    <input
                      id="p5-businessName"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className={inputClass}
                      placeholder="Your Business Name"
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.businessName}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p5-category" className="block text-xs font-medium text-[#F5F5F5]">
                      Business Category *
                    </label>
                    <input
                      id="p5-category"
                      type="text"
                      value={form.businessCategory}
                      onChange={(e) => setForm({ ...form, businessCategory: e.target.value })}
                      className={inputClass}
                      placeholder="e.g., Retail, Clinic, Food, Services"
                    />
                    {errors.businessCategory && (
                      <p className="mt-1 text-xs text-rose-400">{errors.businessCategory}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="p5-location" className="block text-xs font-medium text-[#F5F5F5]">
                      Business Location *
                    </label>
                    <input
                      id="p5-location"
                      type="text"
                      value={form.businessLocation}
                      onChange={(e) => setForm({ ...form, businessLocation: e.target.value })}
                      className={inputClass}
                      placeholder="City / Province, Philippines"
                    />
                    {errors.businessLocation && (
                      <p className="mt-1 text-xs text-rose-400">{errors.businessLocation}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p5-email" className="block text-xs font-medium text-[#F5F5F5]">
                      Email Address *
                    </label>
                    <input
                      id="p5-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="p5-phone" className="block text-xs font-medium text-[#F5F5F5]">
                      Contact Number *
                    </label>
                    <input
                      id="p5-phone"
                      type="tel"
                      value={form.contactNumber}
                      onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                      className={inputClass}
                      placeholder="+63 9XX XXX XXXX"
                    />
                    {errors.contactNumber && (
                      <p className="mt-1 text-xs text-rose-400">{errors.contactNumber}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p5-fb" className="block text-xs font-medium text-[#F5F5F5]">
                      Facebook Page URL
                    </label>
                    <input
                      id="p5-fb"
                      type="url"
                      value={form.facebookPageUrl}
                      onChange={(e) => setForm({ ...form, facebookPageUrl: e.target.value })}
                      className={inputClass}
                      placeholder="https://facebook.com/yourpage"
                    />
                  </div>

                  <div>
                    <label htmlFor="p5-web" className="block text-xs font-medium text-[#F5F5F5]">
                      Existing Website (if applicable)
                    </label>
                    <input
                      id="p5-web"
                      type="url"
                      value={form.existingWebsite}
                      onChange={(e) => setForm({ ...form, existingWebsite: e.target.value })}
                      className={inputClass}
                      placeholder="https://"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="p5-desc" className="block text-xs font-medium text-[#F5F5F5]">
                    Business Description *
                  </label>
                  <textarea
                    id="p5-desc"
                    rows={3}
                    value={form.businessDescription}
                    onChange={(e) => setForm({ ...form, businessDescription: e.target.value })}
                    className={inputClass}
                    placeholder="Briefly describe what your business offers and who your customers are."
                  />
                  {errors.businessDescription && (
                    <p className="mt-1 text-xs text-rose-400">{errors.businessDescription}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p5-why" className="block text-xs font-medium text-[#F5F5F5]">
                    Why Your Business Needs a Website *
                  </label>
                  <textarea
                    id="p5-why"
                    rows={3}
                    value={form.whyWebsite}
                    onChange={(e) => setForm({ ...form, whyWebsite: e.target.value })}
                    className={inputClass}
                    placeholder="How will a website help your business right now?"
                  />
                  {errors.whyWebsite && (
                    <p className="mt-1 text-xs text-rose-400">{errors.whyWebsite}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p5-features" className="block text-xs font-medium text-[#F5F5F5]">
                    Required Website Features
                  </label>
                  <input
                    id="p5-features"
                    type="text"
                    value={form.requiredFeatures}
                    onChange={(e) => setForm({ ...form, requiredFeatures: e.target.value })}
                    className={inputClass}
                    placeholder="e.g., Service list, product gallery, inquiry form, map"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-[#A1A1AA] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-[#27232F] bg-[#09090B] accent-[#8B5CF6]"
                    />
                    <span>
                      I have read and agree to the Project Five terms, including portfolio
                      showcasing if selected, and understand that submitting this application does
                      not guarantee selection.
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1 text-xs text-rose-400">{errors.consent}</p>}
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" className="w-full justify-center py-3.5">
                    {siteConfig.projectFive.applicationFormUrl
                      ? 'Submit Application'
                      : 'Prepare Application for Messenger'}
                  </Button>
                </div>
              </form>

              {submitNotice && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-4 text-sm text-[#F5F5F5]"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C4B5FD]" />
                  <p>{submitNotice}</p>
                </div>
              )}

              {generatedMessage && (
                <div
                  role="region"
                  aria-label="Prepared application message"
                  className="mt-6 rounded-2xl border border-[#8B5CF6]/50 bg-[#09090B] p-5"
                >
                  <p className="font-display text-base font-semibold text-[#F5F5F5]">
                    Application Ready to Send
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Because this site currently operates without a backend database, your
                    application has not been stored automatically. Copy the formatted message below
                    and send it to us on Facebook Messenger.
                  </p>
                  <pre className="mt-4 max-h-56 overflow-y-auto rounded-xl border border-[#27232F] bg-[#121016] p-4 font-mono text-xs whitespace-pre-wrap text-[#C4B5FD]">
                    {generatedMessage}
                  </pre>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button type="button" variant="secondary" onClick={handleCopy}>
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          Copied to Clipboard
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Application Message
                        </>
                      )}
                    </Button>
                    <Button href={siteConfig.contact.messengerUrl} variant="primary">
                      <MessageCircle className="h-4 w-4" />
                      Send via Messenger
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
