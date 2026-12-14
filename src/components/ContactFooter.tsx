import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-white to-teal-500/5 p-8 sm:p-12 dark:from-emerald-500/10 dark:via-zinc-900 dark:to-teal-500/10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Whether you want to collaborate on a web product, explore an AI-assisted tool, or chat about software engineering, feel free to reach out.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
              >
                <Github className="h-4 w-4" />
                <span>GitHub (@{PROFILE.handle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>

              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.links.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 bg-white/80 px-3.5 py-3 text-xs font-medium text-zinc-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:text-emerald-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} (<span className="font-mono">@{PROFILE.handle}</span>). Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            <a href="#top" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
              Back to top
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
