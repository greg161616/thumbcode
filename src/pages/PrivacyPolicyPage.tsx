import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const LAST_UPDATED = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | Thumbcode',
    description: 'Privacy Policy for Thumbcode website visitors, project inquiries, and Project Five applicants.',
    path: '/privacy-policy',
  });

  return (
    <Layout>
      <article className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">Legal &amp; Trust</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#F5F5F5]">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#A1A1AA]">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="mt-10 space-y-8 rounded-3xl border border-[#27232F] bg-[#121016]/85 p-8 text-sm leading-relaxed text-[#A1A1AA] sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                {siteConfig.brandName} does not require user accounts or login credentials to browse
                this website. When you choose to contact us or apply for Project Five, you may
                voluntarily provide your name, business name, email address, contact number, and
                project details.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                2. How Your Information Is Handled
              </h2>
              <p className="mt-2">
                In its initial static configuration, form inputs on this website are formatted
                locally in your browser so you can copy and send them through Facebook Messenger or
                email. If an external form endpoint is configured, submitted details are transmitted
                only to respond to your inquiry or evaluate your Project Five application.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                3. Third-Party Links
              </h2>
              <p className="mt-2">
                Our website contains links to external platforms such as Facebook and Messenger.
                Interactions on those platforms are governed by their respective privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                4. Data Sharing &amp; Retention
              </h2>
              <p className="mt-2">
                We do not sell, rent, or trade your personal or business information to third
                parties. Information shared during project consultations is used strictly for
                communication, quotation preparation, and agreed software delivery.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                5. Contact Us
              </h2>
              <p className="mt-2">
                If you have questions about this Privacy Policy or wish to update or remove
                information you shared with us, please reach out through our{' '}
                <a href="/contact" className="text-[#C4B5FD] underline hover:text-[#F5F5F5]">
                  Contact page
                </a>
                .
              </p>
            </section>

            <div className="border-t border-[#27232F] pt-6">
              <Button to="/" variant="secondary">
                Return to Homepage
              </Button>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
