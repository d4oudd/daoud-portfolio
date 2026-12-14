import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100">
        <motion.div
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400"
        />
        <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
        <main>
          <Hero />
          <ProjectsSection />
          <AboutSkillsSection />
          <ContactFooter />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
