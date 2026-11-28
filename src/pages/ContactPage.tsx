import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { FacebookIcon } from '../components/ui/FacebookIcon';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../config/site';
import { servicesData } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface ContactFormState {
  fullName: string;
  businessName: string;
  email: string;
  contactNumber: string;
  requiredService: string;
  estimatedBudget: string;
  desiredTimeline: string;
  projectDescription: string;
}

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact | Thumbcode',
    description:
      'Start a project or request a quotation from Thumbcode. Connect via our inquiry form, Facebook Messenger, or email.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    businessName: '',
    email: '',
    contactNumber: '',
    requiredService: initialService,
    estimatedBudget: '',
    desiredTimeline: '',
    projectDescription: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [preparedInquiry, setPreparedInquiry] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.requiredService.trim()) next.requiredService = 'Please select a service.';
    if (!form.projectDescription.trim()) {
      next.projectDescription = 'Please tell us briefly about your project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildInquiryText = () =>
    [
      'NEW PROJECT INQUIRY — THUMBCODE',
      `Full Name: ${form.fullName}`,
      `Business Name: ${form.businessName || 'N/A'}`,
      `Email: ${form.email}`,
      `Contact Number: ${form.contactNumber || 'N/A'}`,
      `Required Service: ${form.requiredService}`,
      `Estimated Budget: ${form.estimatedBudget || 'To be discussed'}`,
      `Desired Timeline: ${form.desiredTimeline || 'Flexible'}`,
      `Project Description:\n${form.projectDescription}`,
    ].join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validate()) return;

    if (siteConfig.forms.contactFormUrl) {
      try {
        const res = await fetch(siteConfig.forms.contactFormUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatusMessage('Thank you! Your inquiry has been sent via our form service.');
        setPreparedInquiry(null);
        return;
      } catch {
        setStatusMessage(
          'Unable to reach the external form service right now. Please copy your inquiry below and send it via Messenger or Email.'
        );
      }
    }

    setPreparedInquiry(buildInquiryText());
  };

  const handleCopy = async () => {
    if (!preparedInquiry) return;
    await navigator.clipboard.writeText(preparedInquiry);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-[#27232F] bg-[#09090B] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/60 focus:border-[#8B5CF6] focus:outline-none';

  return (
    <Layout>
      <section className="pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Meaningful"
            description="Share your project goals, request a quotation, or message us directly on Facebook Messenger."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#27232F] bg-[#121016]/85 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#F5F5F5]">Direct Channels</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Prefer a quick conversation? Reach out directly through our official channels.
              </p>

              <div className="mt-6 space-y-4">
                <Button
                  href={siteConfig.contact.messengerUrl}
                  variant="primary"
                  className="w-full justify-center"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Message Us on Messenger
                </Button>

                <Button
                  href={siteConfig.contact.facebookPageUrl}
                  variant="secondary"
                  className="w-full justify-center"
                >
                  <FacebookIcon className="h-4 w-4 text-[#A855F7]" />
                  Visit Official Facebook Page
                </Button>

                <div className="rounded-2xl border border-[#27232F] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#F5F5F5]">
                    <Mail className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                    <span>Email Contact</span>
                  </div>
                  {siteConfig.contact.emailConfigured ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-1.5 block text-sm text-[#C4B5FD] hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    <p className="mt-1.5 font-mono text-xs text-[#A1A1AA]">
                      Not yet configured. Set VITE_CONTACT_EMAIL in .env or src/config/site.ts.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#27232F] bg-[#121016]/90 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#F5F5F5]">Project Inquiry</h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Tell us what you are looking to build and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-[#F5F5F5]">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass}
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-business" className="block text-xs font-medium text-[#F5F5F5]">
                      Business Name
                    </label>
                    <input
                      id="c-business"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className={inputClass}
                      placeholder="Company or organization"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium text-[#F5F5F5]">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-medium text-[#F5F5F5]">
                      Contact Number
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.contactNumber}
                      onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                      className={inputClass}
                      placeholder="+63 9XX XXX XXXX"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="c-service" className="block text-xs font-medium text-[#F5F5F5]">
                      Required Service *
                    </label>
                    <select
                      id="c-service"
                      value={form.requiredService}
                      onChange={(e) => setForm({ ...form, requiredService: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select a service</option>
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other / Custom Project">Other / Custom Project</option>
                    </select>
                    {errors.requiredService && (
                      <p className="mt-1 text-xs text-rose-400">{errors.requiredService}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-budget" className="block text-xs font-medium text-[#F5F5F5]">
                      Estimated Budget
                    </label>
                    <input
                      id="c-budget"
                      type="text"
                      value={form.estimatedBudget}
                      onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
                      className={inputClass}
                      placeholder="e.g., Requesting quote"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-timeline" className="block text-xs font-medium text-[#F5F5F5]">
                      Desired Timeline
                    </label>
                    <input
                      id="c-timeline"
                      type="text"
                      value={form.desiredTimeline}
                      onChange={(e) => setForm({ ...form, desiredTimeline: e.target.value })}
                      className={inputClass}
                      placeholder="e.g., 1 month"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-desc" className="block text-xs font-medium text-[#F5F5F5]">
                    Project Description *
                  </label>
                  <textarea
                    id="c-desc"
                    rows={4}
                    value={form.projectDescription}
                    onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                    className={inputClass}
                    placeholder="Describe your goals, key features, or current workflow challenges."
                  />
                  {errors.projectDescription && (
                    <p className="mt-1 text-xs text-rose-400">{errors.projectDescription}</p>
                  )}
                </div>

                <Button type="submit" variant="primary" className="w-full justify-center py-3.5">
                  {siteConfig.forms.contactFormUrl
                    ? 'Send Project Inquiry'
                    : 'Prepare Inquiry Message'}
                </Button>
              </form>

              {statusMessage && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-4 text-sm text-[#F5F5F5]"
                >
                  {statusMessage}
                </div>
              )}

              {preparedInquiry && (
                <div className="mt-6 rounded-2xl border border-[#8B5CF6]/50 bg-[#09090B] p-5">
                  <p className="font-display text-base font-semibold text-[#F5F5F5]">
                    Inquiry Summary Ready
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    No backend form service is currently configured. Copy the message below and
                    send it to us via Facebook Messenger
                    {siteConfig.contact.emailConfigured ? ' or Email' : ''}.
                  </p>
                  <pre className="mt-4 max-h-52 overflow-y-auto rounded-xl border border-[#27232F] bg-[#121016] p-4 font-mono text-xs whitespace-pre-wrap text-[#C4B5FD]">
                    {preparedInquiry}
                  </pre>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button type="button" variant="secondary" onClick={handleCopy}>
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Inquiry
                        </>
                      )}
                    </Button>
                    <Button href={siteConfig.contact.messengerUrl} variant="primary">
                      <MessageCircle className="h-4 w-4" />
                      Send on Messenger
                    </Button>
                    {siteConfig.contact.emailConfigured && (
                      <Button
                        href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                          `Project Inquiry: ${form.requiredService}`
                        )}&body=${encodeURIComponent(preparedInquiry)}`}
                        variant="secondary"
                      >
                        <Mail className="h-4 w-4" />
                        Open in Email
                      </Button>
                    )}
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
