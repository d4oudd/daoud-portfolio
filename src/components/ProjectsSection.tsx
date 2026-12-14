import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';

const KHATWA_HORIZONS = [
  { horizon: '5–10 Year Vision', example: 'Build meaningful products that empower focused work' },
  { horizon: 'Annual Goal', example: 'Ship & scale AI-assisted planning workflows' },
  { horizon: 'Monthly Milestone', example: 'Refine multi-horizon sync & user onboarding' },
  { horizon: 'Weekly Sprint', example: 'Deliver responsive goal tree & Supabase queries' },
  { horizon: 'Daily Action', example: 'Complete UI polish & review open pull requests' },
];

function TechPill({ label }: { label: string }) {
  return (
    <span className="rounded-lg border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300">
      {label}
    </span>
  );
}

function FeaturedKhatwaCard({ project }: { project: Project }) {
  const [activeHorizon, setActiveHorizon] = useState(0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-white p-6 shadow-sm transition-colors hover:border-emerald-500/45 sm:p-8 dark:bg-zinc-900/75"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl transition-opacity group-hover:opacity-100" />

      <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.95fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <Layers className="h-3.5 w-3.5" />
              Featured Project
            </span>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {project.subtitle}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <TechPill key={t} label={t} />
            ))}
          </div>

          {project.liveUrl && (
            <div className="mt-7">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
              >
                <span>{project.liveLabel ?? 'Visit Project'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/75">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Multi-Horizon Breakdown
            </span>
            <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              Click a level
            </span>
          </div>
          <div className="space-y-2">
            {KHATWA_HORIZONS.map((step, idx) => {
              const active = idx === activeHorizon;
              return (
                <button
                  key={step.horizon}
                  type="button"
                  onClick={() => setActiveHorizon(idx)}
                  className={`w-full cursor-pointer rounded-lg border px-3.5 py-2.5 text-left transition-all ${
                    active
                      ? 'border-emerald-500/50 bg-emerald-500/10 shadow-xs'
                      : 'border-zinc-200/70 bg-white/70 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        active
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {step.horizon}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">0{idx + 1}</span>
                  </div>
                  {active && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      {step.example}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function StandardProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
      className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-zinc-800 dark:bg-zinc-900/70"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {project.subtitle}
          </span>
        </div>

        <h3 className="mt-2.5 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechPill key={t} label={t} />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              <span>{project.liveLabel ?? 'Live Demo'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const featured = PROJECTS.find((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            Projects I&apos;ve Built
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          From AI-powered multi-horizon planning to calm wellness interfaces and film discovery tools.
        </p>
      </motion.div>

      <div className="space-y-6">
        {featured && <FeaturedKhatwaCard project={featured} />}

        <div className="grid gap-6 md:grid-cols-2">
          {others.map((project, index) => (
            <StandardProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
