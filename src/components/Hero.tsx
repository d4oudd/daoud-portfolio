import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const FOCUS_CARDS = [
  {
    label: 'AI Productivity',
    title: 'Khatwa',
    detail: '5–10 yr vision to daily execution',
    badge: 'khatwa.com',
  },
  {
    label: 'Mental Wellness',
    title: 'MindCare',
    detail: 'Calm, accessible self-care UI',
    badge: 'Live App',
  },
  {
    label: 'Media Discovery',
    title: 'LetterBoxd-Plus',
    detail: 'Enhanced film tracking & lists',
    badge: 'Web UI',
  },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800/70">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-3xl dark:bg-emerald-500/15" />

      <div className="relative mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1.35fr_0.95fr] md:items-center md:py-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.role}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50"
          >
            Building clean interfaces &amp;{' '}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              practical AI tools.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
          >
            I&apos;m <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{PROFILE.name}</strong>{' '}
            <span className="font-mono text-sm text-emerald-600 dark:text-emerald-400">(@{PROFILE.handle})</span>.{' '}
            {PROFILE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
          className="relative rounded-2xl border border-zinc-200/90 bg-white/80 p-5 shadow-xl shadow-zinc-950/5 backdrop-blur-sm dark:border-zinc-800/90 dark:bg-zinc-900/70 dark:shadow-black/40"
        >
          <div className="mb-4 flex items-center justify-between border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                d4oudd · selected_focus
              </span>
            </div>
            <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              Web &amp; AI
            </span>
          </div>

          <div className="space-y-3">
            {FOCUS_CARDS.map((card, index) => (
              <motion.a
                key={card.title}
                href="#projects"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.28 + index * 0.08 }}
                className="group flex items-center justify-between rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-3.5 transition-all hover:border-emerald-500/40 hover:bg-emerald-500/5 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-emerald-500/40"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {card.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                    {card.title}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{card.detail}</p>
                </div>
                <span className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  {card.badge}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
