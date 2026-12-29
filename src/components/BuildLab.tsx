import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CRAFT_STAGES } from '../data/portfolioData';

export function BuildLab() {
  const [activeId, setActiveId] = useState(CRAFT_STAGES[0].id);
  const [copied, setCopied] = useState(false);

  const currentStage =
    CRAFT_STAGES.find((stage) => stage.id === activeId) ?? CRAFT_STAGES[0];

  useEffect(() => {
    setCopied(false);
  }, [activeId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentStage.snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="bg-[#11151C] text-[#F8FAFC] py-20 md:py-26 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="max-w-[60ch] mb-12">
          <p className="font-mono text-[12px] text-[#93C5FD] mb-3">Engineering Craft</p>
          <h2
            id="craft-heading"
            className="font-display text-[clamp(1.95rem,3.4vw,2.85rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-white text-balance"
          >
            How ideas move from schema to shipped interface.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive 3-step selector */}
          <div className="lg:col-span-5 divide-y divide-[#232B39] border-y border-[#232B39]">
            {CRAFT_STAGES.map((stage) => {
              const active = stage.id === currentStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  aria-expanded={active}
                  className="w-full py-6 text-left group cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[12px] tabular-nums-lining transition-colors ${
                        active ? 'text-[#60A5FA]' : 'text-[#64748B] group-hover:text-[#94A3B8]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`font-display text-[20px] font-semibold tracking-[-0.02em] transition-colors ${
                          active ? 'text-white' : 'text-[#CBD5E1] group-hover:text-white'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#94A3B8]">
                        {stage.subtitle}
                      </p>

                      {active && (
                        <div className="animate-soft-reveal mt-4 space-y-3">
                          <p className="text-[14px] leading-[1.65] text-[#CBD5E1]">
                            {stage.description}
                          </p>
                          <p className="font-mono text-[12px] text-[#93C5FD]">
                            {stage.deliverables.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live artifact code preview */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#263042] bg-[#161C27] overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#1B2230] border-b border-[#283244]">
                <span className="font-mono text-[12px] text-[#CBD5E1]">
                  {currentStage.filename}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#E2E8F0] bg-[#242D40] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
                >
                  {copied ? (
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

              <div key={currentStage.id} className="animate-soft-reveal">
                <pre className="p-6 md:p-7 overflow-x-auto text-[13px] md:text-[14px] leading-[1.7] font-mono text-[#E2E8F0] min-h-[260px]">
                  <code>{currentStage.snippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
