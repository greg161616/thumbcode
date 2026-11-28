import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projectCategories, projectsData, type ProjectCategory } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PortfolioPage() {
  useDocumentMeta({
    title: 'Portfolio | Thumbcode',
    description:
      'Browse Thumbcode demonstration systems and concept designs across websites, business systems, mobile applications, and IoT.',
    path: '/portfolio',
  });

  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <Layout>
      <section className="pt-16 pb-10 sm:pt-24 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio"
            title="Demonstration Systems & Concept Designs"
            description="Explore how we approach user experience, clean architecture, and practical business workflows. All demonstration projects and concept designs are clearly labeled."
          />

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'border-[#8B5CF6] bg-[#8B5CF6] text-[#F5F5F5] shadow-[0_0_20px_-6px_rgba(139,92,246,0.7)]'
                      : 'border-[#27232F] bg-[#121016] text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#27232F] bg-[#121016]/85 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/60"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-[#27232F] bg-[#09090B]">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 rounded-full border border-[#8B5CF6]/40 bg-[#09090B]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="font-mono text-xs text-[#A855F7]">{project.category}</p>
                        <h2 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors">
                          {project.title}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#27232F] pt-4 text-xs font-medium text-[#C4B5FD]">
                        <span>View Case Study</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
