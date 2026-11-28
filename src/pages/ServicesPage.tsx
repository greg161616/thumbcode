import {
  ArrowRight,
  CheckCircle2,
  Database,
  Globe,
  ShoppingBag,
  Smartphone,
  Workflow,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/animations/Reveal';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { servicesData, type ServiceItem } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const iconMap: Record<ServiceItem['iconName'], typeof Globe> = {
  Globe,
  Database,
  Smartphone,
  ShoppingBag,
  Workflow,
  Wrench,
};

export function ServicesPage() {
  useDocumentMeta({
    title: 'Services | Thumbcode',
    description:
      'Explore Thumbcode software development services: Website Development, Custom Business Systems, Mobile Applications, E-commerce Solutions, and Maintenance.',
    path: '/services',
  });

  return (
    <Layout>
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Tailored Digital Solutions for Growing Businesses"
            description="Every business has unique workflows and goals. We provide custom quotations based on your exact scope—never inflated packages or unnecessary add-ons."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <Reveal key={service.id} delay={index * 0.04}>
                <article
                  id={service.id}
                  className="scroll-mt-24 rounded-3xl border border-[#27232F] bg-[#121016]/80 p-6 sm:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#09090B] text-[#C4B5FD]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h2 className="mt-5 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                        {service.shortDescription}
                      </p>
                      <p className="mt-4 font-mono text-xs text-[#C4B5FD]">
                        Ideal for: {service.idealFor}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#27232F] bg-[#09090B]/90 p-6 lg:col-span-5">
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
                        What We Build
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F5F5]">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#27232F] pt-5">
                        <span className="font-mono text-xs text-[#A1A1AA]">Custom scope</span>
                        <Button
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          variant="primary"
                          className="px-4 py-2.5 text-xs sm:text-sm"
                        >
                          Request a Quotation
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
