import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Printer,
} from 'lucide-react';
import {
  CASE_STUDIES,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  type CaseStudy,
  type CaseStudyCategory,
  type InquiryType,
} from './data/portfolioData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { BuildLab } from './components/BuildLab';
import { CaseStudyModal } from './components/CaseStudyModal';
import { InquirySection } from './components/InquirySection';

type FilterOption = 'All' | CaseStudyCategory;
type ViewMode = 'grid' | 'list';
type RoleLens = 'All' | 'Frontend' | 'Backend' | 'AI & ML';

const FILTER_OPTIONS: FilterOption[] = ['All', 'Full-Stack', 'AI & NLP', 'Machine Learning'];
const ROLE_LENSES: RoleLens[] = ['All', 'Frontend', 'Backend', 'AI & ML'];

export default function App() {
  const [heroProjectIdx, setHeroProjectIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [roleLens, setRoleLens] = useState<RoleLens>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType | null>(null);
  const [referenceCaseStudy, setReferenceCaseStudy] = useState<string | null>(null);

  const heroFeatured = CASE_STUDIES.slice(0, 3);
  const activeHeroProject = heroFeatured[heroProjectIdx] ?? heroFeatured[0];

  const filteredStudies = useMemo(() => {
    if (activeFilter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === activeFilter);
  }, [activeFilter]);

  const scrollToInquiry = () => {
    const target = document.getElementById('inquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquireAboutStudy = (study: CaseStudy) => {
    setInquiryType(study.inquiryTopic);
    setReferenceCaseStudy(study.title);
    setSelectedStudy(null);
    window.setTimeout(scrollToInquiry, 80);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#11151C]">
      <Header onInquireClick={scrollToInquiry} />

      <main className="flex-1">
        {/* 1. Creative Light Developer Hero with Interactive Project Switcher */}
        <section className="relative overflow-hidden border-b border-[#DFE3EA] bg-[#F6F7F9]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-55"
          />

          <div className="relative max-w-[1360px] mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-14 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left typography & actions */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="font-mono text-[12px] md:text-[13px] text-[#1E40AF] font-medium mb-6">
                    {PROFILE.roleHeadline}
                    <span aria-hidden="true" className="mx-2 text-[#98A2B3]">
                      ·
                    </span>
                    <span className="text-[#4A5363]">{PROFILE.location}</span>
                  </p>

                  <h1 className="font-display text-[clamp(2.5rem,4.6vw,4.15rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-[#11151C] text-balance">
                    I design and build software that feels effortless.
                  </h1>

                  <p className="mt-6 text-[16px] md:text-[17px] leading-[1.68] text-[#4A5363] max-w-[50ch]">
                    Computer Science graduate with full-stack internship experience at Infosys
                    Springboard—turning complex workflows into calm React.js interfaces, reliable
                    REST APIs, and applied Python AI tools.
                  </p>
                </div>

                <div className="mt-10 space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={scrollToInquiry}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
                    >
                      <span>Start an Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href="#case-studies"
                      className="inline-flex items-center gap-1.5 px-5 py-3 text-[14px] font-semibold text-[#11151C] bg-white border border-[#D4D9E2] rounded-lg hover:border-[#11151C] transition-colors whitespace-nowrap min-h-[46px]"
                    >
                      Explore Case Studies
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-mono text-[#4A5363]">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1E40AF] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span aria-hidden="true" className="text-[#CBD2DC]">
                      ·
                    </span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1E40AF] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span aria-hidden="true" className="text-[#CBD2DC]">
                      ·
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-[#1E40AF] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Right creative composition: studio photo + interactive project switcher card */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#DFE3EA] bg-white shadow-[0_18px_45px_-28px_rgba(17,21,28,0.28)]">
                  <ResilientImage
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    fallbackLabel="Modern engineering studio desk"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Live Interactive Project Snapshot Switcher */}
                <div className="rounded-2xl bg-white border border-[#DFE3EA] p-5 shadow-[0_12px_32px_-24px_rgba(17,21,28,0.22)]">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#ECEDF1]">
                    <div
                      role="tablist"
                      aria-label="Preview featured project"
                      className="inline-flex items-center gap-1"
                    >
                      {heroFeatured.map((item, idx) => {
                        const active = idx === heroProjectIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setHeroProjectIdx(idx)}
                            className={`px-3 py-1.5 font-mono text-[12px] rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#11151C] text-white'
                                : 'text-[#667085] hover:text-[#11151C] hover:bg-[#F6F7F9]'
                            }`}
                          >
                            {item.index}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedStudy(activeHeroProject)}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1E40AF] hover:text-[#11151C] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Spec</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div key={activeHeroProject.id} className="animate-soft-reveal pt-3.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-[17px] font-semibold text-[#11151C] truncate">
                        {activeHeroProject.shortTitle}
                      </h2>
                      <span className="font-mono text-[11px] text-[#667085] whitespace-nowrap shrink-0">
                        {activeHeroProject.category}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.55] text-[#4A5363] line-clamp-2">
                      {activeHeroProject.summary}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 4-column proof strip directly below hero split */}
            <div className="mt-12 md:mt-14 pt-8 border-t border-[#DFE3EA] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
              <div>
                <div className="font-display text-[26px] font-semibold tracking-[-0.025em] text-[#11151C] tabular-nums-lining">
                  04
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-[#11151C]">
                  Documented Case Studies
                </div>
                <div className="text-[13px] text-[#667085]">Full-stack, NLP, ML, UI systems</div>
              </div>
              <div>
                <div className="font-display text-[26px] font-semibold tracking-[-0.025em] text-[#11151C]">
                  Infosys
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-[#11151C]">
                  Springboard Internship
                </div>
                <div className="text-[13px] text-[#667085]">Full Stack Developer Intern</div>
              </div>
              <div>
                <div className="font-display text-[26px] font-semibold tracking-[-0.025em] text-[#11151C]">
                  B.E. CSE
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-[#11151C]">
                  Sathyabama Institute
                </div>
                <div className="text-[13px] text-[#667085]">Chennai, India</div>
              </div>
              <div>
                <div className="font-display text-[26px] font-semibold tracking-[-0.025em] text-[#11151C]">
                  24 hrs
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-[#11151C]">
                  Inquiry Response
                </div>
                <div className="text-[13px] text-[#667085]">Roles & freelance builds</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Selected Case Studies Bento (Grid + List Toggle) */}
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="bg-white py-20 md:py-26 scroll-mt-16"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <p className="font-mono text-[12px] text-[#1E40AF] font-medium mb-2.5">
                  Selected Work
                </p>
                <h2
                  id="case-studies-heading"
                  className="font-display text-[clamp(1.95rem,3.3vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#11151C]"
                >
                  Engineering Case Studies
                </h2>
                <p className="mt-3 text-[15px] text-[#4A5363] max-w-[54ch] leading-[1.6]">
                  Full technical walkthroughs with interactive flow steppers, REST API contracts,
                  and copyable Python pipelines.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 no-print">
                <div
                  role="tablist"
                  aria-label="Filter case studies by discipline"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const active = activeFilter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(option)}
                        className={`px-3.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                          active
                            ? 'bg-white text-[#11151C] shadow-xs'
                            : 'text-[#4A5363] hover:text-[#11151C]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="group"
                  aria-label="Switch case study view"
                  className="inline-flex items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    aria-label="Grid view"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                      viewMode === 'grid'
                        ? 'bg-white text-[#11151C] shadow-xs'
                        : 'text-[#4A5363] hover:text-[#11151C]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Grid</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                    aria-label="List view"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                      viewMode === 'list'
                        ? 'bg-white text-[#11151C] shadow-xs'
                        : 'text-[#4A5363] hover:text-[#11151C]'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Index</span>
                  </button>
                </div>
              </div>
            </div>

            {viewMode === 'list' ? (
              <div className="rounded-2xl border border-[#DFE3EA] overflow-hidden bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#DFE3EA] bg-[#F6F7F9] text-[12px] font-mono text-[#667085]">
                        <th className="py-3.5 px-5 font-medium">No.</th>
                        <th className="py-3.5 px-5 font-medium">Project</th>
                        <th className="py-3.5 px-5 font-medium">Discipline</th>
                        <th className="py-3.5 px-5 font-medium hidden md:table-cell">Core Stack</th>
                        <th className="py-3.5 px-5 font-medium hidden lg:table-cell">Context</th>
                        <th className="py-3.5 px-5 font-medium">Year</th>
                        <th className="py-3.5 px-5 font-medium text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEDF1] text-[14px]">
                      {filteredStudies.map((study) => (
                        <tr
                          key={study.id}
                          onClick={() => setSelectedStudy(study)}
                          className="group hover:bg-[#F6F7F9] transition-colors cursor-pointer"
                        >
                          <td className="py-4 px-5 font-mono text-[12px] text-[#1E40AF] tabular-nums-lining">
                            {study.index}
                          </td>
                          <td className="py-4 px-5 font-display font-semibold text-[#11151C] group-hover:text-[#1E40AF] transition-colors">
                            {study.shortTitle}
                          </td>
                          <td className="py-4 px-5 text-[#4A5363] whitespace-nowrap">
                            {study.category}
                          </td>
                          <td className="py-4 px-5 font-mono text-[12px] text-[#667085] hidden md:table-cell">
                            {study.stack.slice(0, 3).join(', ')}
                          </td>
                          <td className="py-4 px-5 text-[#4A5363] hidden lg:table-cell">
                            {study.context}
                          </td>
                          <td className="py-4 px-5 font-mono text-[12px] text-[#667085] tabular-nums-lining whitespace-nowrap">
                            {study.year}
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                setSelectedStudy(study);
                              }}
                              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1E40AF] hover:text-[#11151C] cursor-pointer"
                            >
                              <span>Open</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {filteredStudies.map((study, index) => {
                  const isLead = activeFilter === 'All' && index === 0;
                  return (
                    <article
                      key={study.id}
                      onClick={() => setSelectedStudy(study)}
                      className={`group flex flex-col bg-[#F6F7F9] rounded-2xl border border-[#DFE3EA] overflow-hidden transition-all duration-200 hover:border-[#1E40AF]/60 hover:bg-white cursor-pointer ${
                        isLead ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                      }`}
                    >
                      <div
                        className={`overflow-hidden bg-[#E6E9EE] ${
                          isLead
                            ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] lg:col-span-7'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <ResilientImage
                          src={study.image}
                          alt={study.imageAlt}
                          fallbackLabel={study.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div
                        className={`p-6 md:p-8 flex flex-col justify-between ${
                          isLead ? 'lg:col-span-5 lg:p-10' : 'flex-1'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 text-[12px] text-[#667085]">
                            <span className="font-mono tabular-nums-lining font-medium text-[#1E40AF]">
                              {study.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{study.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums-lining">{study.year}</span>
                          </div>

                          <h3
                            className={`mt-3 font-display font-semibold tracking-[-0.025em] leading-[1.18] text-[#11151C] group-hover:text-[#1E40AF] transition-colors ${
                              isLead ? 'text-[26px] md:text-[30px]' : 'text-[22px]'
                            }`}
                          >
                            {study.title}
                          </h3>

                          <p className="mt-3 text-[15px] leading-[1.65] text-[#4A5363]">
                            {study.summary}
                          </p>
                        </div>

                        <div className="mt-7 pt-5 border-t border-[#DFE3EA] flex items-center justify-between gap-4">
                          <span className="font-mono text-[12px] text-[#667085] truncate">
                            {study.stack.slice(0, 3).join(' · ')}
                          </span>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedStudy(study);
                            }}
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#11151C] group-hover:text-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Read Case Study</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3. Deep Graphite Interactive Build Lab Band */}
        <BuildLab />

        {/* 4. Experience & Role-Filterable Skills */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="bg-[#F6F7F9] py-20 md:py-26 scroll-mt-16"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-10">
            {/* Experience split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-[#DFE3EA]">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="font-mono text-[12px] text-[#1E40AF] font-medium mb-2.5">
                    Background
                  </p>
                  <h2
                    id="experience-heading"
                    className="font-display text-[clamp(1.95rem,3.3vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#11151C]"
                  >
                    Experience & Education
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#4A5363] max-w-[44ch]">
                    Computer Science graduate based in Chennai focused on modular web applications,
                    dependable backend workflows, and practical Python machine learning integration.
                  </p>
                </div>

                <div className="pt-2 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#11151C] bg-white border border-[#D4D9E2] rounded-lg hover:border-[#1E40AF] transition-colors cursor-pointer min-h-[42px]"
                  >
                    <Printer className="w-4 h-4 text-[#1E40AF]" />
                    <span>Print Summary / Save PDF</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#DFE3EA]">
                {EXPERIENCE.map((entry) => (
                  <article key={entry.organization} className="py-8 first:pt-0 last:pb-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                      <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#11151C]">
                        {entry.role}
                      </h3>
                      <span className="font-mono text-[12px] text-[#667085] whitespace-nowrap shrink-0">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] font-medium text-[#1E40AF]">
                      {entry.organization}
                      <span aria-hidden="true" className="mx-2 text-[#98A2B3]">
                        ·
                      </span>
                      <span className="text-[#4A5363] font-normal">{entry.location}</span>
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#4A5363]">
                      {entry.summary}
                    </p>
                    {entry.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {entry.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#344054]"
                          >
                            <span
                              className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#1E40AF] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Interactive Role-Filtered Skills Row */}
            <div className="pt-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                <div>
                  <h3 className="font-display text-[24px] md:text-[28px] font-semibold tracking-[-0.025em] text-[#11151C]">
                    Technical Stack
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#4A5363]">
                    Filter by engineering focus to highlight relevant skills.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Highlight technical skills by role"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8EBF0] rounded-xl no-print"
                >
                  {ROLE_LENSES.map((lens) => {
                    const active = roleLens === lens;
                    return (
                      <button
                        key={lens}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRoleLens(lens)}
                        className={`px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                          active
                            ? 'bg-white text-[#11151C] shadow-xs'
                            : 'text-[#4A5363] hover:text-[#11151C]'
                        }`}
                      >
                        {lens}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SKILL_GROUPS.map((group) => {
                  const highlighted = group.roleLens.includes(roleLens);
                  return (
                    <div
                      key={group.id}
                      className={`rounded-2xl border p-6 transition-all duration-200 flex flex-col justify-between ${
                        highlighted
                          ? 'bg-white border-[#DFE3EA] opacity-100'
                          : 'bg-[#F0F2F5] border-[#E4E7EC] opacity-45'
                      }`}
                    >
                      <div>
                        <h4 className="font-display text-[17px] font-semibold text-[#11151C]">
                          {group.label}
                        </h4>
                        <p className="mt-1 text-[13px] text-[#667085]">{group.note}</p>
                      </div>

                      <ul className="mt-5 pt-4 border-t border-[#ECEDF1] space-y-2">
                        {group.skills.map((skill) => (
                          <li key={skill} className="text-[14px] font-medium text-[#11151C]">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Two-Tone Inquiry Studio */}
        <InquirySection
          preselectedType={inquiryType}
          referenceCaseStudy={referenceCaseStudy}
          onClearContext={() => {
            setReferenceCaseStudy(null);
            setInquiryType(null);
          }}
        />
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="bg-[#11151C] text-[#94A3B8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px]">
          <p className="text-[#E2E8F0]">
            © {new Date().getFullYear()} {PROFILE.name}
            <span aria-hidden="true" className="mx-2 text-[#475569]">
              ·
            </span>
            <span className="font-mono text-[12px] text-[#8E9AB0]">{PROFILE.domain}</span>
          </p>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6">
            <a href="#case-studies" className="hover:text-white transition-colors">
              Case Studies
            </a>
            <a href="#craft" className="hover:text-white transition-colors">
              Craft
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </footer>

      <CaseStudyModal
        study={selectedStudy}
        allStudies={CASE_STUDIES}
        onClose={() => setSelectedStudy(null)}
        onSelectStudy={(study) => setSelectedStudy(study)}
        onInquireAboutStudy={handleInquireAboutStudy}
      />
    </div>
  );
}
