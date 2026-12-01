import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export function Experience() {
  const { ref, isVisible } = useInView();

  return (
    <section id="experience" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-400 text-[11px] font-semibold uppercase tracking-widest mb-2">
              Career &middot; 3+ Years
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Professional Experience
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
            Enterprise web applications, RESTful APIs, database architecture, and IIS deployment.
          </p>
        </div>

        <div className="relative pl-5 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-indigo-500 before:via-violet-400 before:to-slate-300 dark:before:to-slate-800">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">
              <div
                className={`absolute -left-[18px] sm:-left-[26px] top-5 w-3.5 h-3.5 rounded-full border-2 border-slate-50 dark:border-slate-950 ${
                  exp.current
                    ? 'bg-violet-500 shadow-[0_0_12px_rgba(20,184,166,0.6)]'
                    : 'bg-indigo-500'
                }`}
              />

              <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-6 hover:border-indigo-500/40 transition-all duration-300 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-700 dark:text-violet-300 text-xs font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                    {exp.current && (
                      <span className="ml-1 w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                    )}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mt-0.5 mb-4 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" />
                  {exp.company}
                </p>

                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-500 dark:bg-violet-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
