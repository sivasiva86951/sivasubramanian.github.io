import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  QrCode,
  Store,
} from 'lucide-react';
import { useState } from 'react';
import { projects } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import { GithubIcon } from './BrandIcons';

const projectIcons = {
  graduation: GraduationCap,
  store: Store,
  qr: QrCode,
  calendar: CalendarDays,
};

export function Projects() {
  const { ref, isVisible } = useInView();
  const [selectedTech, setSelectedTech] = useState<string>('All');

  const filterTags = ['All', 'React', 'Angular', '.NET', 'MySQL', 'SQL Server'];

  const filteredProjects =
    selectedTech === 'All'
      ? projects
      : projects.filter((p) =>
          p.tech.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()))
        );

  return (
    <section id="projects" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4 sm:mb-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-widest mb-2">
              Portfolio &middot; Demo &amp; Personal Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Featured Projects
            </h2>
          </div>

          {/* Interactive Tech Filter */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by technology">
            {filterTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTech(tag)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedTech === tag
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-sm shadow-indigo-500/20'
                    : 'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-8 text-center">
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              No projects match the selected filter.
            </p>
            <button
              type="button"
              onClick={() => setSelectedTech('All')}
              className="mt-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {filteredProjects.map((project) => {
              const Icon = projectIcons[project.icon];
              return (
                <article
                  key={project.id}
                  className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900/65 border border-slate-200 dark:border-slate-800/90 p-5 sm:p-6 hover:border-indigo-500/40 transition-all duration-300 shadow-xs overflow-hidden"
                >
                  <div>
                    {/* Mini UI Mockup Header */}
                    <div className="rounded-xl bg-slate-100/90 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800/80 p-3.5 mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                              {project.badge}
                            </span>
                            <span className="text-[11px] font-medium text-violet-600 dark:text-violet-400">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="w-2 h-2 rounded-full bg-indigo-400" />
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-3">
                      {project.description}
                    </p>

                    {/* My Contribution */}
                    <div className="rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/15 px-3.5 py-2.5 mb-4">
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                          My Contribution:{' '}
                        </span>
                        {project.contribution}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-slate-600 dark:text-slate-300 text-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3.5 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[11px] font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
