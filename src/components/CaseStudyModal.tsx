import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  allStudies: CaseStudy[];
  onClose: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onInquireAboutStudy: (study: CaseStudy) => void;
}

export function CaseStudyModal({
  study,
  allStudies,
  onClose,
  onSelectStudy,
  onInquireAboutStudy,
}: CaseStudyModalProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [codeCopied, setCodeCopied] = useState(false);

  useEffect(() => {
    setActiveStageIdx(0);
    setCodeCopied(false);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;

    const currentIndex = allStudies.findIndex((item) => item.id === study.id);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && allStudies.length > 1) {
        onSelectStudy(allStudies[(currentIndex + 1) % allStudies.length]);
      } else if (event.key === 'ArrowLeft' && allStudies.length > 1) {
        onSelectStudy(allStudies[(currentIndex - 1 + allStudies.length) % allStudies.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, allStudies, onClose, onSelectStudy]);

  if (!study) return null;

  const currentIndex = allStudies.findIndex((item) => item.id === study.id);
  const prevStudy = allStudies[(currentIndex - 1 + allStudies.length) % allStudies.length];
  const nextStudy = allStudies[(currentIndex + 1) % allStudies.length];
  const activeStage = study.architecture[activeStageIdx] ?? study.architecture[0];

  const handleCopyCode = async () => {
    if (!study.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(study.codeSnippet.content);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      setCodeCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#11151C]/70 backdrop-blur-sm p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[1040px] max-h-[94vh] md:max-h-[90vh] bg-[#F6F7F9] text-[#11151C] rounded-t-2xl md:rounded-2xl overflow-y-auto shadow-2xl border border-[#DFE3EA]">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 md:px-10 py-4 bg-[#F6F7F9]/95 backdrop-blur-md border-b border-[#DFE3EA]">
          <div className="flex items-center gap-2 text-[13px] text-[#4A5363] truncate">
            <span className="font-mono tabular-nums-lining text-[#1E40AF] font-medium">
              Case Study {study.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{study.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline font-mono tabular-nums-lining">{study.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DFE3EA] bg-white text-[#11151C] hover:bg-[#11151C] hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cover & title */}
        <div className="px-6 md:px-10 pt-8 md:pt-10 pb-8">
          <p className="text-[13px] font-medium text-[#4A5363] mb-3">
            {study.context}
            <span aria-hidden="true" className="mx-2 text-[#98A2B3]">
              ·
            </span>
            {study.role}
          </p>
          <h2
            id="case-study-modal-title"
            className="font-display text-[clamp(1.75rem,3.4vw,2.7rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#11151C] text-balance max-w-[26ch]"
          >
            {study.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#4A5363] max-w-[66ch]">
            {study.summary}
          </p>

          <div className="mt-7 aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#DFE3EA] bg-white">
            <ResilientImage
              src={study.image}
              alt={study.imageAlt}
              fallbackLabel={study.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#DFE3EA]">
            {study.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#11151C] tabular-nums-lining">
                  {metric.value}
                </div>
                <div className="mt-1 text-[13px] text-[#4A5363]">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 text-[13px]">
            <span className="font-mono text-[#667085] shrink-0">Stack</span>
            <p className="text-[#11151C] font-medium leading-relaxed">
              {study.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* White monograph chapters */}
        <div className="bg-white border-t border-[#DFE3EA] px-6 md:px-10 py-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h3 className="font-display text-[18px] font-semibold text-[#11151C] mb-3">
                01. Context & Problem
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4A5363]">{study.problem}</p>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-semibold text-[#11151C] mb-3">
                02. Engineering Approach
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4A5363]">{study.approach}</p>
            </div>
          </div>

          {/* 03 Interactive Architecture Stepper */}
          <div className="pt-8 border-t border-[#ECEDF1]">
            <h3 className="font-display text-[18px] font-semibold text-[#11151C] mb-5">
              03. System Flow Stepper
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {study.architecture.map((stage, idx) => {
                const active = idx === activeStageIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    aria-pressed={active}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#11151C] text-white border-[#11151C]'
                        : 'bg-[#F6F7F9] text-[#11151C] border-[#DFE3EA] hover:border-[#1E40AF]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums-lining ${
                        active ? 'text-[#93C5FD]' : 'text-[#1E40AF]'
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <div className="mt-1 font-display text-[15px] font-semibold">
                      {stage.label}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeStage && (
              <div
                key={activeStage.step}
                className="animate-soft-reveal mt-4 p-5 rounded-xl bg-[#F6F7F9] border border-[#DFE3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <p className="text-[14px] leading-[1.65] text-[#344054] max-w-[60ch]">
                  {activeStage.detail}
                </p>
                <span className="font-mono text-[12px] text-[#1E40AF] bg-white border border-[#DFE3EA] px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
                  {activeStage.artifact}
                </span>
              </div>
            )}
          </div>

          {/* 04 Technical Spec Table or Code Block */}
          <div className="pt-8 border-t border-[#ECEDF1]">
            <h3 className="font-display text-[18px] font-semibold text-[#11151C] mb-5">
              04. {study.specTitle}
            </h3>

            {study.specKind === 'code' && study.codeSnippet ? (
              <div className="rounded-xl bg-[#11151C] text-[#F8FAFC] overflow-hidden border border-[#1E2634]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#181E28] border-b border-[#252E3F]">
                  <span className="font-mono text-[12px] text-[#CBD5E1]">
                    {study.codeSnippet.filename}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium text-[#E2E8F0] bg-[#242E40] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
                  >
                    {codeCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-5 overflow-x-auto text-[13px] leading-[1.68] font-mono text-[#E2E8F0]">
                  <code>{study.codeSnippet.content}</code>
                </pre>
              </div>
            ) : (
              <div className="rounded-xl border border-[#DFE3EA] overflow-hidden bg-[#F6F7F9]/60">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-[#DFE3EA] text-[14px]">
                      {study.specRows?.map((row) => (
                        <tr key={`${row.label}-${row.target}`}>
                          <td className="py-3.5 px-5 font-mono text-[12px] font-medium text-[#1E40AF] whitespace-nowrap align-top">
                            {row.label}
                          </td>
                          <td className="py-3.5 px-5 font-mono text-[13px] text-[#11151C] font-medium whitespace-nowrap align-top">
                            {row.target}
                          </td>
                          <td className="py-3.5 px-5 text-[13px] text-[#4A5363] leading-relaxed">
                            {row.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* 05 Decisions & Outcome */}
          <div className="pt-8 border-t border-[#ECEDF1] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h3 className="font-display text-[18px] font-semibold text-[#11151C] mb-4">
                05. Engineering Decisions
              </h3>
              <ul className="space-y-3">
                {study.decisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#4A5363]"
                  >
                    <span
                      className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#1E40AF] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[18px] font-semibold text-[#11151C] mb-4">
                06. Outcome
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4A5363]">{study.outcome}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onInquireAboutStudy(study)}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
                >
                  Discuss This Project
                </button>
                <a
                  href={study.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[14px] font-medium text-[#11151C] bg-[#F6F7F9] border border-[#DFE3EA] rounded-lg hover:border-[#11151C] transition-colors min-h-[42px] whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Prev / Next */}
        <div className="bg-[#F6F7F9] border-t border-[#DFE3EA] px-6 md:px-10 py-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectStudy(prevStudy)}
            className="inline-flex items-center gap-3 text-left group cursor-pointer py-1"
          >
            <ArrowLeft className="w-4 h-4 text-[#667085] group-hover:text-[#1E40AF] transition-colors shrink-0" />
            <div>
              <span className="block text-[12px] text-[#667085]">Previous</span>
              <span className="block text-[14px] font-semibold text-[#11151C] group-hover:text-[#1E40AF] transition-colors">
                {prevStudy.shortTitle}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectStudy(nextStudy)}
            className="inline-flex items-center justify-end gap-3 text-right group cursor-pointer py-1"
          >
            <div>
              <span className="block text-[12px] text-[#667085]">Next</span>
              <span className="block text-[14px] font-semibold text-[#11151C] group-hover:text-[#1E40AF] transition-colors">
                {nextStudy.shortTitle}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#667085] group-hover:text-[#1E40AF] transition-colors shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
