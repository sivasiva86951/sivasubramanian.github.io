import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const eduIcons = {
  graduation: GraduationCap,
  book: BookOpen,
  award: Award,
};

export function Education() {
  const { ref, isVisible } = useInView();

  return (
    <section id="education" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 p-5 sm:p-6 shadow-xs transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-400 text-[11px] font-semibold uppercase tracking-widest mb-2">
              Academic
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Education &amp; Training
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
            Computer Science foundation and full-stack software engineering training
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {educationList.map((edu) => {
            const Icon = eduIcons[edu.icon];
            return (
              <div
                key={edu.id}
                className="rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800/90 p-5 hover:border-violet-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white mb-3.5 shadow-sm shadow-violet-500/20">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-slate-500 text-xs mb-3.5">{edu.period}</p>
                </div>

                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-700 dark:text-violet-300 text-xs font-semibold">
                    {edu.grade}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
