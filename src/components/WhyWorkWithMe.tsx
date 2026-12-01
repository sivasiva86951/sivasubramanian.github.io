import { ShieldCheck } from 'lucide-react';
import { whyWorkWithMe } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export function WhyWorkWithMe() {
  const { ref, isVisible } = useInView();

  return (
    <section id="why-me" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`rounded-2xl bg-white dark:bg-slate-900/45 border border-slate-200 dark:border-slate-800/80 p-5 sm:p-6 shadow-xs transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-widest mb-2">
              Value Proposition
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Why Work With Me?
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
            Practical engineering focused on reliability, clarity, and long-term maintainability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {whyWorkWithMe.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800 p-4 hover:border-violet-500/40 transition-colors"
            >
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
