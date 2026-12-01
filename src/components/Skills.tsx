import { Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const iconMap = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  const { ref, isVisible } = useInView();

  return (
    <section id="skills" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-widest mb-2">
              Technical Stack
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Technical Skills
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
            Core technologies and tools I use across frontend, backend, databases, and deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <div
                key={category.id}
                className="group relative rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-5 hover:border-indigo-500/40 transition-all duration-300 overflow-hidden shadow-xs"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${category.accent} opacity-80 group-hover:opacity-100 transition-opacity`}
                />

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${category.accent} p-0.5 shadow-sm`}
                  >
                    <div className="w-full h-full rounded-[10px] bg-white dark:bg-slate-950 flex items-center justify-center text-indigo-600 dark:text-indigo-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
