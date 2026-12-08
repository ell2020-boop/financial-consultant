import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CASE_STUDIES, CaseStudy, PageRoute } from '../data/teoarisData';
import { EditorialImage, EditorialReveal } from '../components/MotionPrimitives';

interface CaseStudiesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES = [
  'Show All',
  'Strategy',
  'Business Transformation',
  'Organisation & People',
  'Market Entry',
] as const;

type DossierTab = 'brief' | 'intervention' | 'outcomes';

export function CaseStudiesPage({ onNavigate }: CaseStudiesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Show All');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [dossierTab, setDossierTab] = useState<DossierTab>('brief');

  const filtered =
    activeCategory === 'Show All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === activeCategory);

  const openDossier = (cs: CaseStudy) => {
    setDossierTab('brief');
    setSelectedCase(cs);
  };

  return (
    <div className="bg-[#F6F2EA] text-[#14120F]">
      {/* Portfolio / Case Studies Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-12 lg:pt-22 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <EditorialReveal variant="fadeInDown">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                <span>Client Mandates</span>
                <span aria-hidden="true">·</span>
                <span>Verified Impact</span>
              </div>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-[72px] font-light leading-[1.0] tracking-[-0.02em] text-[#14120F] text-balance">
                Selected <span className="italic">Mandates.</span>
              </h1>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <EditorialReveal variant="fadeInRight">
              <p className="text-base font-light leading-[1.7] text-[#5E584F]">
                Our consulting portfolio spans consumer goods, fintech, healthcare, agribusiness, logistics, and energy services—anchored by quantifiable commercial and organizational results.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Filter Controls with Sliding Antique Gold Underline */}
        <div className="mt-12 flex flex-wrap border-b border-[#DDD5C5] gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative pb-3.5 px-4 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#14120F] font-semibold'
                    : 'text-[#8A8175] hover:text-[#14120F]'
                }`}
              >
                <span>{cat}</span>
                {active && (
                  <motion.div
                    layoutId="portfolio-filter-underline"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A67C2E]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((cs, idx) => (
            <EditorialReveal key={cs.id} variant="fadeInUp" delay={idx * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="h-full bg-white border border-[#DDD5C5] hover:border-[#A67C2E]/60 transition-colors p-7 flex flex-col justify-between"
              >
                <div>
                  {cs.image ? (
                    <div className="aspect-[4/3] overflow-hidden border border-[#DDD5C5] bg-[#EFE9DC] mb-6">
                      <EditorialImage
                        src={cs.image}
                        alt={cs.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-[#0E0D0B] text-[#F6F2EA] p-7 flex flex-col justify-between mb-6 border border-[#D4B475]/30">
                      <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D4B475]">
                        {cs.sector}
                      </span>
                      <div className="font-display text-4xl font-light tracking-tight tabular-nums">
                        {cs.headlineMetric}
                      </div>
                      <span className="text-xs font-mono text-[#8A8175]">
                        {cs.location}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#8A8175]">
                    <span className="text-[#A67C2E] font-medium">{cs.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.timeframe}</span>
                  </div>

                  <div className="mt-3 font-display text-2xl font-normal text-[#14120F] tabular-nums">
                    {cs.headlineMetric}
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-light leading-snug text-[#14120F]">
                    {cs.title}
                  </h2>

                  <p className="mt-3 text-sm font-light leading-relaxed text-[#5E584F]">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DDD5C5] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#8A8175]">{cs.location}</span>
                  <button
                    type="button"
                    onClick={() => openDossier(cs)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] font-medium text-[#14120F] hover:text-[#A67C2E] transition-colors cursor-pointer"
                  >
                    <span>Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            </EditorialReveal>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-20 p-8 md:p-12 bg-[#EFE9DC] border border-[#DDD5C5] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-display text-3xl md:text-4xl font-light text-[#14120F]">
              Planning a strategic initiative or commercial <span className="italic">turnaround?</span>
            </h3>
            <p className="text-sm font-light text-[#5E584F]">
              Speak directly with our advisory partners in Ogba, Ikeja about your mandate.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact-us')}
            className="teoaris-btn-primary cursor-pointer"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Case Study Detail Dossier Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0E0D0B]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F6F2EA] text-[#14120F] border border-[#C9BFA9] p-6 sm:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#DDD5C5] pb-5">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A8175] flex items-center gap-2">
                    <span className="text-[#A67C2E] font-medium">{selectedCase.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCase.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCase.timeframe}</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-light text-[#14120F]">
                    {selectedCase.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close case study brief"
                  onClick={() => setSelectedCase(null)}
                  className="w-10 h-10 border border-[#C9BFA9] flex items-center justify-center hover:bg-[#0E0D0B] hover:text-[#F6F2EA] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Outcome Highlight Strip */}
              <div className="mt-6 bg-[#0E0D0B] text-[#F6F2EA] p-6 flex items-center justify-between gap-4 border border-[#D4B475]/25">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D4B475]">
                    Primary Outcome
                  </div>
                  <div className="mt-1 font-display text-3xl font-light tabular-nums">
                    {selectedCase.headlineMetric}
                  </div>
                </div>
                <span className="text-xs font-mono text-[#8A8175]">
                  {selectedCase.location}
                </span>
              </div>

              {/* Tabbed Dossier Switcher */}
              <div className="mt-6 flex flex-wrap border-b border-[#DDD5C5] gap-2">
                {[
                  { id: 'brief' as DossierTab, label: '01. Executive Brief' },
                  { id: 'intervention' as DossierTab, label: '02. Intervention' },
                  { id: 'outcomes' as DossierTab, label: '03. Outcomes' },
                ].map((tab) => {
                  const active = dossierTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setDossierTab(tab.id)}
                      className={`relative pb-3 px-3 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'text-[#14120F] font-semibold'
                          : 'text-[#8A8175] hover:text-[#14120F]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {active && (
                        <motion.div
                          layoutId="dossier-tab-underline"
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A67C2E]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="mt-6 min-h-[160px]">
                <AnimatePresence mode="wait">
                  {dossierTab === 'brief' && (
                    <motion.div
                      key="brief"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <p className="text-base font-light leading-relaxed text-[#14120F]">
                        {selectedCase.summary}
                      </p>
                      <div className="p-5 bg-white border border-[#DDD5C5]">
                        <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#A67C2E]">
                          Client Challenge
                        </h4>
                        <p className="mt-2 text-sm font-light leading-relaxed text-[#5E584F]">
                          {selectedCase.challenge}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {dossierTab === 'intervention' && (
                    <motion.div
                      key="intervention"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3"
                    >
                      {selectedCase.intervention.map((step) => (
                        <div
                          key={step}
                          className="p-4 bg-white border border-[#DDD5C5] flex items-start gap-3 text-sm font-light leading-relaxed text-[#14120F]"
                        >
                          <span className="mt-2 w-1.5 h-1.5 bg-[#A67C2E] rounded-full shrink-0" />
                          <span>{step}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {dossierTab === 'outcomes' && (
                    <motion.div
                      key="outcomes"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3"
                    >
                      {selectedCase.outcomes.map((out) => (
                        <div
                          key={out}
                          className="p-4 bg-white border border-[#DDD5C5] flex items-start gap-3 text-sm font-normal text-[#14120F]"
                        >
                          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#A67C2E]" />
                          <span>{out}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 pt-5 border-t border-[#DDD5C5] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCase(null);
                    onNavigate('/contact-us');
                  }}
                  className="teoaris-btn-primary cursor-pointer"
                >
                  <span>Book Similar Mandate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
