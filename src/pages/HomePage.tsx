import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Database,
  Globe,
  MessageCircle,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroFingerprintIllustration } from '../components/animations/HeroFingerprintIllustration';
import { Reveal } from '../components/animations/Reveal';
import { Layout } from '../components/layout/Layout';
import { RebrandingBanner } from '../components/layout/RebrandingBanner';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../config/site';
import { faqData } from '../data/faq';
import { businessTransformations, processSteps } from '../data/process';
import { projectsData } from '../data/projects';
import { servicesData, type ServiceItem } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const serviceIcons: Record<ServiceItem['iconName'], typeof Globe> = {
  Globe,
  Database,
  Smartphone,
  ShoppingBag,
  Workflow,
  Wrench,
};

export function HomePage() {
  useDocumentMeta({
    title: 'Thumbcode | Digital Solutions at Your Fingertips.',
    description:
      'Independent software development studio in the Philippines building modern websites, custom business systems, mobile applications, and automation solutions.',
    path: '/',
  });

  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout topBanner={<RebrandingBanner />}>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-[#27232F] bg-[#121016]/90 px-4 py-1.5 font-mono text-xs font-medium tracking-[0.18em] text-[#C4B5FD] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#A855F7]" aria-hidden="true" />
                INDEPENDENT SOFTWARE DEVELOPMENT STUDIO
              </p>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Digital Solutions at Your{' '}
                <span className="bg-gradient-to-r from-[#C4B5FD] via-[#A855F7] to-[#8B5CF6] bg-clip-text text-transparent">
                  Fingertips.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                We turn ideas into powerful websites, intelligent applications, and custom business
                systems designed to help your business grow.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/contact" variant="primary" className="px-6 py-3.5 text-base">
                  Start a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/portfolio" variant="secondary" className="px-6 py-3.5 text-base">
                  Explore Our Work
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <HeroFingerprintIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview — Bento Grid */}
      <section className="border-t border-[#27232F]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Capabilities"
                title="Practical Software Built Around Your Business"
                description="From high-converting websites to custom internal systems, every solution is engineered for clarity, reliability, and long-term growth."
              />
              <Button to="/services" variant="secondary" className="shrink-0">
                View All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {servicesData.map((service, index) => {
              const Icon = serviceIcons[service.iconName];
              return (
                <Reveal
                  key={service.id}
                  delay={index * 0.05}
                  className={service.featuredSpan ?? 'md:col-span-2 lg:col-span-1'}
                >
                  <Link
                    to={`/services#${service.id}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#27232F] bg-[#121016]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/60 hover:bg-[#16131C]"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#27232F] bg-[#09090B] text-[#C4B5FD] transition-colors group-hover:border-[#8B5CF6]/50 group-hover:text-[#A855F7]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F5F5]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] transition-transform group-hover:translate-x-1">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Problem Section */}
      <section className="border-t border-[#27232F]/70 bg-[#121016]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Digitalize"
              title="Your Business Deserves Better Technology."
              description="Stop losing hours to manual workarounds. We turn everyday operational bottlenecks into clean, dependable digital workflows."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {businessTransformations.map((item, idx) => (
              <Reveal key={item.problem} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#27232F] bg-[#09090B]/90 p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="rounded-md border border-[#27232F] bg-[#121016] px-2.5 py-1 text-[#A1A1AA] line-through decoration-[#A1A1AA]/60">
                        {item.problem}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                      <span className="rounded-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-1 text-[#C4B5FD]">
                        {item.solution}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#F5F5F5]">{item.benefit}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-[#27232F]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Portfolio & Concepts"
                title="Solutions Designed for Real Operations"
                description="Explore our demonstration systems and concept designs—transparently labeled to showcase our engineering and UI/UX standards."
              />
              <Button to="/portfolio" variant="secondary" className="shrink-0">
                Explore Portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectsData.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#27232F] bg-[#121016]/85 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/60"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#27232F] bg-[#09090B]">
                    <img
                      src={project.screenshot}
                      alt={`${project.title} interface preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-[#8B5CF6]/40 bg-[#09090B]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#C4B5FD] backdrop-blur-sm">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-xs text-[#A855F7]">{project.shortCategory}</p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#27232F] pt-4">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#27232F] bg-[#09090B] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Five-Step Development Process */}
      <section className="border-t border-[#27232F]/70 bg-[#121016]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="A Clear Five-Step Development Process"
              description="Every project follows a structured workflow so you always know what is being built, tested, and delivered."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="grid gap-3 sm:grid-cols-5 lg:col-span-7 lg:grid-cols-1">
              {processSteps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#8B5CF6] bg-[#121016] shadow-[0_0_24px_-10px_rgba(139,92,246,0.7)]'
                        : 'border-[#27232F] bg-[#09090B]/70 hover:border-[#8B5CF6]/40'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-semibold ${
                        isActive ? 'text-[#A855F7]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {step.step}
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-[#F5F5F5]">
                        {step.title}
                      </p>
                      <p className="hidden text-xs text-[#A1A1AA] lg:block">{step.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-8">
                <div>
                  <span className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">
                    Step {processSteps[activeStep].step}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">
                    {processSteps[activeStep].step} — {processSteps[activeStep].title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#F5F5F5]">
                    {processSteps[activeStep].description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {processSteps[activeStep].detail}
                  </p>
                </div>
                <div className="mt-8 border-t border-[#27232F] pt-6">
                  <Button to="/contact" variant="primary">
                    Discuss Your Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Five Promotional Section */}
      {siteConfig.projectFive.active && (
        <section className="border-t border-[#27232F]/70 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#121016] via-[#121016] to-[#6D28D9]/20 p-8 sm:p-12 lg:p-16">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3.5 py-1 font-mono text-xs font-medium text-[#C4B5FD]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {siteConfig.projectFive.campaignName}
                    </span>
                    <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                      5 Businesses. 5 Websites. One Digital Beginning.
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                      We are selecting five businesses to receive professional website development
                      with zero development fees.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button to="/project-five" variant="primary" className="px-6 py-3.5">
                        Apply for a Free Website
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <div className="rounded-2xl border border-[#27232F] bg-[#09090B]/90 p-6 text-center">
                      <p className="font-mono text-xs tracking-widest text-[#A1A1AA] uppercase">
                        Available Slots
                      </p>
                      <p className="mt-2 font-display text-5xl font-bold text-[#C4B5FD]">
                        {siteConfig.projectFive.availableSlots}
                        <span className="text-2xl text-[#A1A1AA]">
                          {' '}
                          / {siteConfig.projectFive.totalSlots}
                        </span>
                      </p>
                      <p className="mt-2 text-xs text-[#A1A1AA]">
                        Zero development fees for selected businesses
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="border-t border-[#27232F]/70 bg-[#121016]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              description="Clear answers about our development process, pricing approach, and Project Five."
              align="center"
            />
          </Reveal>

          <div className="mt-12 space-y-3">
            {faqData.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#27232F] bg-[#09090B]/90"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#121016]/60 cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#F5F5F5] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C4B5FD] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#27232F] px-6 py-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call-to-Action */}
      <section className="border-t border-[#27232F]/70 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 overflow-hidden rounded-3xl border border-[#27232F] bg-[#121016]/80 shadow-2xl shadow-[#8B5CF6]/10">
              <img
                src={siteConfig.logos.cover}
                alt="Thumbcode — Digital Solutions at Your Fingertips"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Have an Idea? Let&apos;s Build It.
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] sm:text-lg">
              Your next digital solution starts with a conversation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href={siteConfig.contact.messengerUrl} variant="secondary" className="px-6 py-3.5">
                <MessageCircle className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                Message Us on Facebook
              </Button>
              <Button to="/contact" variant="primary" className="px-6 py-3.5">
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
