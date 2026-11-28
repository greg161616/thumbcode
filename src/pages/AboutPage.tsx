import { ArrowRight, Compass, Eye, HeartHandshake, Lightbulb, RefreshCw, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/animations/Reveal';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const coreValues = [
  {
    title: 'Innovation',
    description: 'Applying modern, purposeful technologies to solve everyday business challenges.',
    icon: Lightbulb,
  },
  {
    title: 'Reliability',
    description: 'Building dependable software that your team and customers can trust daily.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality',
    description: 'Crafting clean interfaces and maintainable code without shortcuts.',
    icon: Compass,
  },
  {
    title: 'Transparency',
    description: 'Clear communication, honest timelines, and straightforward scope.',
    icon: Eye,
  },
  {
    title: 'Continuous Improvement',
    description: 'Refining our craft and keeping pace with evolving web and software standards.',
    icon: RefreshCw,
  },
  {
    title: 'Client-Focused Development',
    description: 'Designing around real business needs rather than unnecessary complexity.',
    icon: HeartHandshake,
  },
];

export function AboutPage() {
  useDocumentMeta({
    title: 'About | Thumbcode',
    description:
      'Learn about Thumbcode, an independent software development brand founded by Greg Tomco in the Philippines.',
    path: '/about',
  });

  return (
    <Layout>
      <section className="pt-16 pb-16 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About Thumbcode"
            title="Human Ideas. Intelligent Technology."
            description="Thumbcode is an independent software development brand founded by Greg Tomco, focused on creating practical, modern, and customized digital solutions for businesses."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-[#27232F] bg-[#121016]/85 p-8">
                <p className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">Mission</p>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#F5F5F5]">
                  Accessible Technology for Real Businesses
                </h2>
                <p className="mt-4 leading-relaxed text-[#A1A1AA]">
                  To make technology more accessible to businesses through reliable and purposeful
                  software solutions.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-[#27232F] bg-[#121016]/85 p-8">
                <p className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">Vision</p>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#F5F5F5]">
                  Empowering Digital Growth
                </h2>
                <p className="mt-4 leading-relaxed text-[#A1A1AA]">
                  To empower businesses through innovative digital experiences and intelligent
                  systems.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-[#27232F]/70 bg-[#121016]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Core Values"
              title="Principles That Guide Every Build"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={idx * 0.04}>
                  <div className="h-full rounded-2xl border border-[#27232F] bg-[#09090B]/90 p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#27232F] bg-[#121016] text-[#A855F7]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#F5F5F5]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="border-t border-[#27232F]/70 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-3xl border border-[#27232F] bg-[#121016]/85 p-8 sm:p-12 md:grid-cols-12">
              <div className="flex justify-center md:col-span-4">
                <div className="w-full max-w-xs overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-[#09090B]">
                  <img
                    src={siteConfig.logos.profile}
                    alt="Thumbcode — Digital Solutions at Your Fingertips"
                    className="h-auto w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">
                  Founder
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F5F5]">
                  {siteConfig.founder}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#A855F7]">{siteConfig.founderRole}</p>
                <p className="mt-4 leading-relaxed text-[#A1A1AA]">
                  As an independent software developer in the Philippines, Greg founded Thumbcode
                  to help small businesses, entrepreneurs, and organizations adopt modern websites
                  and tailored software without the overhead of large agencies.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to="/contact" variant="primary">
                    Work With Thumbcode
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button to="/project-five" variant="secondary">
                    Explore Project Five
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
