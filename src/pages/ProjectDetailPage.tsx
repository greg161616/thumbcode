import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { projectsData } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  useDocumentMeta({
    title: project ? `${project.title} | Thumbcode Portfolio` : 'Project Not Found | Thumbcode',
    description: project
      ? project.summary
      : 'The requested project case study could not be found.',
    path: project ? `/portfolio/${project.slug}` : '/portfolio',
  });

  if (!project) {
    return (
      <Layout>
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <h1 className="font-display text-3xl font-bold text-[#F5F5F5]">Project Not Found</h1>
          <p className="mt-4 text-[#A1A1AA]">
            The project case study you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8">
            <Button to="/portfolio" variant="primary">
              Back to Portfolio
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="pt-12 pb-24 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3.5 py-1 font-mono text-xs font-medium text-[#C4B5FD]">
              {project.status}
            </span>
            <span className="rounded-full border border-[#27232F] bg-[#121016] px-3.5 py-1 font-mono text-xs text-[#A1A1AA]">
              {project.category}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AA]">{project.overview}</p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#27232F] bg-[#121016]">
            <img
              src={project.screenshot}
              alt={`${project.title} interface mockup`}
              className="w-full object-cover"
            />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#27232F] bg-[#121016]/80 p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                Business Challenges
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#27232F] bg-[#121016]/80 p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                Proposed &amp; Implemented Solutions
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                {project.solutions.map((solution) => (
                  <li key={solution} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]"
                      aria-hidden="true"
                    />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#27232F] bg-[#121016]/80 p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">Key Features</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F5F5]">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#27232F] bg-[#121016]/80 p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[#27232F] bg-[#09090B] px-3.5 py-2 font-mono text-xs text-[#C4B5FD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.demoUrl && (
                <div className="mt-6">
                  <Button href={project.demoUrl} variant="secondary">
                    View Live Demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#8B5CF6]/40 bg-[#121016] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F5F5F5]">
                Need a similar solution for your business?
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                We can tailor this architecture around your exact workflow and requirements.
              </p>
            </div>
            <Button
              to={`/contact?service=${encodeURIComponent(project.shortCategory)}`}
              variant="primary"
              className="shrink-0"
            >
              Request a Quotation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </article>
    </Layout>
  );
}
