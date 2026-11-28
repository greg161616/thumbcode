import { AlertTriangle, ArrowLeft, Calendar, ExternalLink, User } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { FacebookIcon } from '../components/ui/FacebookIcon';
import { ThumbcodeLogo } from '../components/ui/ThumbcodeLogo';
import { siteConfig } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function RebrandingPage() {
  useDocumentMeta({
    title: 'Official Rebranding Announcement | Thumbcode',
    description:
      'Official public rebranding announcement from Thumbcode, founded by Greg Tomco, documenting our transition to the Thumbcode brand identity.',
    path: '/rebranding',
  });

  const {
    previousFacebookPageName,
    newBrandName,
    effectiveDate,
    rebrandingPostUrl,
    officialFacebookPageUrl,
  } = siteConfig.rebranding;

  const missingFields: string[] = [];
  if (!previousFacebookPageName) missingFields.push('Glorious Plays');
  if (!effectiveDate) missingFields.push('November 28, 2026');
  if (!officialFacebookPageUrl) missingFields.push('https://www.facebook.com/gloriousplae');
  if (!rebrandingPostUrl) missingFields.push('https://www.facebook.com/share/p/1FX7eXqSGd/');

  const displayPrevName = previousFacebookPageName || 'Glorious Plays';
  const displayDate = effectiveDate || '11/28/2026';

  return (
    <Layout>
      <article className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {missingFields.length > 0 && (
            <div
              role="note"
              className="mb-8 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-200"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-amber-100">
                    Configuration Required Before Publishing
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
                    Please configure the following values in{' '}
                    <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono">
                      src/config/site.ts
                    </code>{' '}
                    (or via <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono">.env</code>
                    ) before submitting this page as supporting evidence:
                  </p>
                  <ul className="mt-2 list-disc space-y-0.5 pl-5 font-mono text-xs">
                    {missingFields.map((field) => (
                      <li key={field}>{field}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-[#27232F] bg-[#121016]/90 p-8 sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27232F] pb-6">
              <ThumbcodeLogo size="lg" />
              <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-4 py-1.5 font-mono text-xs font-medium text-[#C4B5FD]">
                OFFICIAL PUBLIC NOTICE
              </span>
            </div>

            <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              A New Name. A New Identity. A New Beginning.
            </h1>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#27232F] bg-[#09090B]">
              <img
                src={siteConfig.logos.cover}
                alt="Thumbcode — Digital Solutions at Your Fingertips"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Key Verification Metadata */}
            <dl className="mt-8 grid gap-4 rounded-2xl border border-[#27232F] bg-[#09090B] p-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs text-[#A1A1AA] uppercase">
                  Previous Facebook Page Name
                </dt>
                <dd className="mt-1 font-display text-base font-semibold text-[#F5F5F5]">
                  {displayPrevName}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-[#A1A1AA] uppercase">New Brand Name</dt>
                <dd className="mt-1 font-display text-base font-semibold text-[#C4B5FD]">
                  {newBrandName}
                </dd>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-1 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs text-[#A1A1AA] uppercase">
                    Effective Rebranding Date
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">{displayDate}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <User className="mt-1 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs text-[#A1A1AA] uppercase">Founder</dt>
                  <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">{siteConfig.founder}</dd>
                </div>
              </div>
            </dl>

            {/* Official Announcement Copy */}
            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#F5F5F5]/90 sm:text-lg">
              <p>
                We officially announce our transition from{' '}
                <strong className="text-[#C4B5FD]">{displayPrevName}</strong> to{' '}
                <strong className="text-[#F5F5F5]">{newBrandName}</strong>.
              </p>
              <p className="text-[#A1A1AA]">
                This rebranding reflects our new direction and commitment to providing modern
                websites, custom business systems, mobile applications, and digital solutions for
                businesses.
              </p>
              <p className="text-[#A1A1AA]">
                Thumbcode represents innovation, creativity, and accessible technology designed
                around real business needs.
              </p>
              <p className="text-[#A1A1AA]">
                Our official Facebook Page will continue to serve as our platform for sharing
                projects, services, announcements, and digital opportunities.
              </p>
              <p className="font-medium text-[#F5F5F5]">
                Thank you for supporting us as we begin this new chapter.
              </p>
            </div>

            {/* Official Links */}
            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#27232F] pt-8">
              {officialFacebookPageUrl ? (
                <Button href={officialFacebookPageUrl} variant="primary">
                  <FacebookIcon className="h-4 w-4" />
                  Official Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              ) : (
                <span className="rounded-xl border border-[#27232F] bg-[#09090B] px-4 py-2.5 font-mono text-xs text-[#A1A1AA]">
                  Official Facebook Page URL: https://www.facebook.com/gloriousplae
                </span>
              )}

              {rebrandingPostUrl ? (
                <Button href={rebrandingPostUrl} variant="secondary">
                  View Public Facebook Announcement
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              ) : (
                <span className="rounded-xl border border-[#27232F] bg-[#09090B] px-4 py-2.5 font-mono text-xs text-[#A1A1AA]">
                  Facebook Announcement Post URL: https://www.facebook.com/share/p/1FX7eXqSGd/
                </span>
              )}

              <Button to="/" variant="ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Return to Homepage
              </Button>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
