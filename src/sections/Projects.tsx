import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, Send } from 'lucide-react';
import { projects } from '../data/projects';
import type { ProjectType } from '../data/projects';
import type { TranslationType } from '../data/translations';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface ProjectsProps {
  language: 'pt' | 'en';
  t: TranslationType;
}

export default function Projects({ language, t }: ProjectsProps) {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'ai'>('all');

  const categories: { id: 'all' | 'ai' | 'backend' | 'fullstack' | 'frontend'; label: string }[] = [
    { id: 'all', label: t.projects.all },
    { id: 'ai', label: t.projects.ai },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Fullstack' },
    { id: 'frontend', label: 'Frontend' },
  ];

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-heading m-0 mb-4 text-text-title">
            {t.projects.title}
          </h2>
          <p className="text-base sm:text-lg text-text-body max-w-xl mx-auto mb-6">
            {t.projects.subtitle}
          </p>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all cursor-pointer relative ${
                filter === cat.id
                  ? 'text-white'
                  : 'text-text-body hover:text-text-title border border-border-card bg-bg-card'
              }`}
            >
              <span className="relative z-10">{cat.label}</span>
              {filter === cat.id && (
                <motion.span
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-primary rounded-xl"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Featured Spotlight Case Study */}
        <AnimatePresence mode="popLayout">
          {featuredProjects.map((project: ProjectType) => (
            <motion.article
              key={`featured-${project.id}`}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mb-10 rounded-3xl bg-bg-card border border-primary/30 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 grid lg:grid-cols-12"
            >
              {/* Featured Image — full uncropped artwork with ambient backdrop */}
              <div className="lg:col-span-5 relative overflow-hidden min-h-[240px] lg:min-h-full bg-slate-950 border-b lg:border-b-0 lg:border-r border-border-card flex items-center justify-center p-4 sm:p-6">
                <img
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-30 pointer-events-none"
                />
                <img
                  src={project.image}
                  alt={project.title}
                  className="relative z-10 w-full h-auto max-h-full object-contain rounded-2xl shadow-2xl border border-white/10 hover:scale-[1.02] transition-transform duration-500"
                  loading="eager"
                />
              </div>

              {/* Featured Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between text-left gap-5">
                <div className="flex flex-col gap-4">
                  <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.projects.featuredBadge}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading m-0 text-text-title">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-text-body m-0">
                    {project.description[language]}
                  </p>

                  {/* Key Metrics */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {project.metrics.map((metric, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl bg-bg-base border border-border-card"
                        >
                          <p className="text-lg sm:text-xl font-extrabold font-heading text-primary m-0">
                            {metric.value}
                          </p>
                          <p className="text-[11px] sm:text-xs text-text-body m-0 mt-0.5 leading-snug">
                            {metric.label[language]}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-bg-base text-text-body border border-border-card"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Always-visible Featured Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-card">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover shadow-sm transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>{t.projects.viewCode}</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-base border border-border-card text-text-title text-sm font-semibold hover:border-primary/50 hover:text-primary transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{t.projects.viewLive}</span>
                    </a>
                  )}
                  {project.bot && (
                    <a
                      href={project.bot}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-base border border-border-card text-text-title text-sm font-semibold hover:border-primary/50 hover:text-primary transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>{t.projects.viewBot}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {/* Grid of Projects */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {regularProjects.map((project: ProjectType) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group flex flex-col rounded-3xl bg-bg-card border border-border-card overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative overflow-hidden aspect-video bg-slate-100 border-b border-border-card">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover ${
                      project.imageAlign === 'top'
                        ? 'object-top'
                        : project.imageAlign === 'bottom'
                        ? 'object-bottom'
                        : 'object-center'
                    } group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                  />
                </div>

                {/* Info Wrap */}
                <div className="flex-1 p-6 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight font-heading m-0 mb-2.5 text-text-title group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-body mb-5 m-0">
                      {project.description[language]}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-col gap-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 text-[10px] font-bold rounded-md bg-bg-base text-text-body border border-border-card"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Always-visible Card Actions (Mobile & Desktop friendly) */}
                    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-card">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-base border border-border-card text-xs font-semibold text-text-title hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{t.projects.viewCode}</span>
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{t.projects.viewLive}</span>
                        </a>
                      )}
                      {project.linkedin && (
                        <a
                          href={project.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-base border border-border-card text-xs font-semibold text-text-body hover:border-primary/50 hover:text-primary transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          <span>{t.projects.viewPost}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-text-body text-lg">{t.projects.noProjects}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
