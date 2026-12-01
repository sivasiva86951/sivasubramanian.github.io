import { CheckCircle2 } from 'lucide-react';
import { aboutHighlights, personalInfo } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export function About() {
  const { ref, isVisible } = useInView();

  return (
    <section id="about-me" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`rounded-2xl bg-white dark:bg-slate-900/55 border border-slate-200 dark:border-slate-800/80 p-5 sm:p-7 shadow-xs transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-widest">
              About Me
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Engineering Reliable Web Applications &amp; Digital Products
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {personalInfo.intro}
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              {personalInfo.introSecondary}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {aboutHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800 p-4 hover:border-indigo-500/40 transition-colors"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-violet-500 dark:text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
