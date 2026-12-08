import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ENGAGEMENT_PROCESS,
  GENERATED_IMAGES,
  IMPACT_METRICS,
  PageRoute,
  SERVICE_PILLARS,
} from '../data/teoarisData';
import {
  AnimatedCounter,
  EditorialImage,
  EditorialReveal,
} from '../components/MotionPrimitives';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedPillar, setSelectedPillar] = useState<string>('all');

  const visiblePillars =
    selectedPillar === 'all'
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((p) => p.id === selectedPillar);

  return (
    <div className="bg-[#F6F2EA] text-[#14120F]">
      {/* Services Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-16 lg:pt-22 lg:pb-20 border-b border-[#DDD5C5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <EditorialReveal variant="fadeInDown">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                <span>Capabilities &amp; Practice Areas</span>
                <span aria-hidden="true">·</span>
                <span>End-To-End Delivery</span>
              </div>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-[72px] font-light leading-[1.0] tracking-[-0.02em] text-[#14120F] text-balance">
                Advisory <span className="italic">Capabilities.</span>
              </h1>
              <p className="mt-6 text-base md:text-lg font-light leading-[1.7] text-[#5E584F] max-w-2xl">
                We advise startups preparing to scale, mid-market firms entering new markets, and established enterprises transforming operations, commercial engines, and leadership capability.
              </p>
              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact-us')}
                  className="teoaris-btn-primary cursor-pointer"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5">
            <EditorialReveal variant="fadeInRight">
              <div className="aspect-[4/3] overflow-hidden border border-[#DDD5C5] bg-[#EFE9DC]">
                <EditorialImage
                  src={GENERATED_IMAGES.boardroom}
                  alt="Teoaris Consulting executive advisory engagement"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* Interactive Pillar Filter Tabs with Sliding Gold Underline */}
        <div className="mt-14 flex flex-wrap border-b border-[#DDD5C5] gap-2">
          {[
            { id: 'all', label: '00. All Practice Areas' },
            ...SERVICE_PILLARS.map((p) => ({
              id: p.id,
              label: `${p.index}. ${p.title}`,
            })),
          ].map((tab) => {
            const active = selectedPillar === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPillar(tab.id)}
                className={`relative pb-3.5 px-4 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#14120F] font-semibold'
                    : 'text-[#8A8175] hover:text-[#14120F]'
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <motion.div
                    layoutId="services-tab-underline"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A67C2E]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Detailed Practice Pillars on White Band */}
      <section className="bg-white border-b border-[#DDD5C5] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-12">
          {visiblePillars.map((pillar, idx) => (
            <EditorialReveal key={pillar.id} variant="fadeInUp" delay={idx * 0.05}>
              <div className="bg-[#F6F2EA] border border-[#DDD5C5] hover:border-[#A67C2E]/60 transition-colors p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-5">
                  <div className="h-[260px] sm:h-[320px] overflow-hidden border border-[#DDD5C5] bg-[#EFE9DC]">
                    <EditorialImage
                      src={pillar.image || GENERATED_IMAGES.boardroom}
                      alt={pillar.imageAlt || pillar.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[11px] text-[#A67C2E] font-medium uppercase tracking-[0.22em] tabular-nums">
                      {pillar.index} / Practice Pillar
                    </div>
                    <h2 className="mt-2 font-display text-4xl sm:text-5xl font-light tracking-[-0.02em] text-[#14120F]">
                      {pillar.title}
                    </h2>
                    <p className="mt-4 text-base font-light leading-relaxed text-[#5E584F] max-w-2xl">
                      {pillar.summary}
                    </p>

                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {pillar.offerings.map((offering) => (
                        <div
                          key={offering}
                          className="flex items-start gap-2.5 p-3.5 bg-white border border-[#DDD5C5] text-sm font-normal text-[#14120F]"
                        >
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#A67C2E]" />
                          <span>{offering}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#DDD5C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs font-mono text-[#5E584F]">
                      {pillar.deliverableNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact-us')}
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-medium text-[#14120F] hover:text-[#A67C2E] shrink-0 cursor-pointer transition-colors"
                    >
                      <span>Discuss Scope</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* Counters Band */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {IMPACT_METRICS.map((metric) => (
            <AnimatedCounter
              key={metric.id}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              context={metric.context}
            />
          ))}
        </div>
      </section>

      {/* Our Process — How We Work 01-04 on Velvet Onyx Band */}
      <section className="bg-[#0E0D0B] text-[#F6F2EA] py-22 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <EditorialReveal variant="fadeInDown">
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#D4B475] font-medium">
              Our Process
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.02em] text-[#F6F2EA]">
              How We <span className="italic">Work</span>
            </h2>
          </EditorialReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ENGAGEMENT_PROCESS.map((item, idx) => (
              <EditorialReveal key={item.step} variant="fadeInUp" delay={idx * 0.08}>
                <div className="border-t border-[#D4B475]/35 pt-6 h-full flex flex-col">
                  <div className="font-mono text-xl font-medium text-[#D4B475] tabular-nums">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-light text-[#F6F2EA]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#C8C0B0]">
                    {item.description}
                  </p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
