import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollToTop } from './components/ScrollToTop';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 relative overflow-x-hidden transition-colors duration-200">
      {/* Subtle fixed background grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70 dark:opacity-60 -z-10" />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services onSelectService={setSelectedService} />
        <WhyWorkWithMe />
        <Education />
        <Contact key={selectedService} prefilledSubject={selectedService} />
      </main>

      <Footer />
      <ScrollToTop />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
