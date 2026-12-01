import { Check, CheckCircle2, Copy, Printer, X } from 'lucide-react';
import { useState } from 'react';
import { atsResumeData, personalInfo } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copiedText, setCopiedText] = useState(false);

  if (!open) return null;

  const buildPlainTextResume = () => {
    const lines: string[] = [
      personalInfo.name.toUpperCase(),
      atsResumeData.headline,
      `${personalInfo.linkedin.replace('https://www.', '')} | ${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.shortLocation}`,
      '',
      'SUMMARY',
      atsResumeData.summary,
      '',
      'PROFESSIONAL EXPERIENCE',
      ...atsResumeData.experience.flatMap((exp) => [
        `${exp.role} - ${exp.company} (${exp.period})`,
        ...exp.bullets.map((b) => `- ${b}`),
        '',
      ]),
      'PROJECT EXPERIENCE',
      ...atsResumeData.projects.flatMap((proj) => [
        `${proj.title} (${proj.period})`,
        ...proj.bullets.map((b) => `- ${b}`),
        '',
      ]),
      'TECHNICAL SKILLS',
      ...atsResumeData.skills.map((s) => `- ${s.label}: ${s.items}`),
      '',
      'EDUCATION',
      ...atsResumeData.education.map((e) => `${e.degree}, ${e.institution} (${e.period})`),
    ];
    return lines.join('\n');
  };

  const handleCopyPlainText = () => {
    navigator.clipboard.writeText(buildPlainTextResume());
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/75 backdrop-blur-sm print:static print:p-0 print:bg-white print:block"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 print:max-h-none print:overflow-visible print:shadow-none print:border-none print:rounded-none">
        {/* Sticky Modal Toolbar */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-slate-50/95 backdrop-blur-md border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <h2 id="resume-modal-title" className="text-sm font-bold text-slate-900">
              ATS-Optimized Resume
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 text-[11px] font-semibold">
              <CheckCircle2 className="w-3 h-3" />
              Single-Column &middot; Standard ATS Format
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied Text
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy ATS Text
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 100% ATS-Friendly Single-Column Printable Resume */}
        <div
          id="ats-resume-print"
          className="p-6 sm:p-8 space-y-3 text-[12px] leading-snug text-slate-900 font-sans print:p-0 print:space-y-2 print:text-[10.5px] print:leading-[1.32]"
        >
          {/* Header */}
          <header className="text-center border-b-2 border-slate-900 pb-2 print:pb-1.5">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950 uppercase print:text-[18px]">
              {personalInfo.name}
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5 print:text-[11px]">
              {atsResumeData.headline}
            </p>
            <p className="text-[11px] text-slate-700 mt-0.5 print:text-[10px]">
              {personalInfo.linkedin.replace('https://www.', '')} | {personalInfo.phone} |{' '}
              {personalInfo.email} | {personalInfo.shortLocation}
            </p>
          </header>

          {/* Summary */}
          <section>
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5 mb-1 print:text-[10.5px]">
              SUMMARY
            </h2>
            <p className="text-slate-800">{atsResumeData.summary}</p>
          </section>

          {/* Professional Experience */}
          <section>
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5 mb-1.5 print:text-[10.5px]">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="space-y-2">
              {atsResumeData.experience.map((exp) => (
                <div key={exp.company}>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-slate-950">
                      {exp.role} - {exp.company} ({exp.location})
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-700 print:text-[10px]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc pl-4 space-y-0.5 text-slate-800">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Project Experience */}
          <section>
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5 mb-1.5 print:text-[10.5px]">
              PROJECT EXPERIENCE
            </h2>
            <div className="space-y-1.5">
              {atsResumeData.projects.map((proj) => (
                <div key={proj.title}>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-slate-950">{proj.title}</h3>
                    <span className="text-[11px] font-semibold text-slate-700 print:text-[10px]">
                      {proj.period}
                    </span>
                  </div>
                  <ul className="mt-0.5 list-disc pl-4 space-y-0.5 text-slate-800">
                    {proj.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5 mb-1 print:text-[10.5px]">
              TECHNICAL SKILLS
            </h2>
            <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
              {atsResumeData.skills.map((skill) => (
                <li key={skill.label}>
                  <span className="font-bold text-slate-950">{skill.label}: </span>
                  {skill.items}
                </li>
              ))}
            </ul>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5 mb-1 print:text-[10.5px]">
              EDUCATION
            </h2>
            {atsResumeData.education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-wrap justify-between items-baseline gap-2"
              >
                <p className="font-bold text-slate-950">
                  {edu.degree}, <span className="font-normal text-slate-800">{edu.institution}</span>
                </p>
                <span className="text-[11px] font-semibold text-slate-700 print:text-[10px]">
                  {edu.period}
                </span>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
