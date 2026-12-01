import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="no-print fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-gradient-to-r from-sky-500 to-teal-400 text-slate-950 shadow-lg shadow-sky-500/25 flex items-center justify-center hover:brightness-110 hover:-translate-y-0.5 transition-all cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
