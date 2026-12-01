import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { freelanceServices } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const { ref, isVisible } = useInView();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Web & UI', 'Applications', 'Backend & Support'];
  const visibleServices =
    activeCategory === 'All'
      ? freelanceServices
      : freelanceServices.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-5 sm:py-6 px-3 sm:px-5 lg:px-6 max-w-[1440px] mx-auto">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4 sm:mb-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-400 text-[11px] font-semibold uppercase tracking-widest mb-2">
              Freelance Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Services for Businesses &amp; Organizations
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter freelance services">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-sm'
                    : 'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {visibleServices.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900/65 border border-slate-200 dark:border-slate-800/90 p-5 hover:border-violet-500/40 transition-all duration-300 shadow-xs"
            >
              <div>
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2">
                  {service.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <a
                href="#contact"
                onClick={() => onSelectService(service.title)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
              >
                Enquire Now
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
