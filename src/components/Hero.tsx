import { ArrowRight, Code2, Database, FileDown, Layers, MapPin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-22 pb-8 sm:pt-26 sm:pb-10 px-3 sm:px-5 lg:px-6 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-28 -left-28 w-80 h-80 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-28 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{personalInfo.title}</span>
          </div>

          <div className="space-y-3">
            <p className="text-sm sm:text-base font-semibold text-indigo-600 dark:text-indigo-400 tracking-wide uppercase">
              {personalInfo.name}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
              Building{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-500 dark:from-indigo-400 dark:via-purple-300 dark:to-violet-400 bg-clip-text text-transparent">
                Digital Solutions
              </span>{' '}
              That Make a Difference.
            </h1>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {personalInfo.supportingText}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20 hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700/80 hover:border-indigo-500/60 transition-all"
            >
              Hire Me
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-300 transition-all cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Download Resume
            </button>
          </div>

          {/* Social & Core Stack */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>

            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>

            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono">
              {['.NET 8', 'React', 'Angular', 'C#', 'MySQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Developer Profile Card */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            {/* Profile Card */}
            <div className="relative rounded-2xl bg-white/95 dark:bg-slate-900/85 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl dark:shadow-2xl overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-purple-500/15" />

              <div className="relative flex flex-col items-center text-center">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-br from-indigo-400 to-violet-400 shadow-lg shadow-indigo-500/20 mb-3.5">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                    <img
                      src={personalInfo.avatar}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {personalInfo.name}
                </h2>
                <p className="text-violet-600 dark:text-violet-400 font-medium text-xs sm:text-sm mt-0.5 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 shrink-0" />
                  <span>Full Stack &amp; Freelance Developer</span>
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>{personalInfo.shortLocation}</span>
                </p>

                <div className="w-full grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800/90">
                  {personalInfo.highlights.map((item) => (
                    <div key={item.label} className="text-center">
                      <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500 mt-0.5 font-medium">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Clean Non-Overlapping Tech Stack Row */}
                <div className="w-full grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800/90">
                  <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
                    <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mb-1" />
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                      React / Angular
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      Modern UI
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
                    <Layers className="w-4 h-4 text-violet-600 dark:text-violet-400 mb-1" />
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                      ASP.NET Core
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      REST APIs
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
                    <Database className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mb-1" />
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                      MySQL &amp; SQL
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      Data Layer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
