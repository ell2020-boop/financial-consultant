import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FIRM_PRINCIPLES,
  GENERATED_IMAGES,
  IMPACT_METRICS,
  PageRoute,
  SERVICE_PILLARS,
} from '../data/teoarisData';
import {
  AnimatedCounter,
  EditorialImage,
  EditorialReveal,
  ScrollScaleBackdrop,
} from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const EXCELLENCE_PILLARS = [
  {
    index: '01',
    title: 'Dynamic Strategy',
    description:
      'We build adaptive corporate and market-entry strategies grounded in Nigerian and West African economic realities—never recycled global templates.',
  },
  {
    index: '02',
    title: 'Proven Delivery',
    description:
      'Our consultants work alongside client executives from diagnostic through implementation, ensuring initiatives translate into operating metrics.',
  },
  {
    index: '03',
    title: 'Collaborative Capability',
    description:
      'We combine core strategy specialists with seasoned industry operators to transfer lasting analytical and leadership skills to your internal teams.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F6F2EA] text-[#14120F]">
      {/* Page Hero Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-16 lg:pt-22 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <EditorialReveal variant="fadeInDown">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                <span>Our Firm</span>
                <span aria-hidden="true">·</span>
                <span>Lagos, Nigeria</span>
              </div>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-[72px] font-light leading-[1.0] tracking-[-0.02em] text-[#14120F] text-balance">
                Management Advisory With <span className="italic">Unwavering</span> Standards.
              </h1>
            </EditorialReveal>

            <EditorialReveal variant="fadeInLeft" delay={0.12}>
              <p className="mt-6 text-base md:text-lg font-light leading-[1.7] text-[#5E584F] max-w-2xl">
                Teoaris Consulting is a Lagos-based management consulting firm partnering with startups, mid-market firms, and established enterprises to solve complex organizational challenges, sharpen strategy, and build durable operating capabilities.
              </p>
              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="teoaris-btn-primary cursor-pointer"
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5">
            <EditorialReveal variant="fadeInRight">
              <div className="aspect-[4/3] overflow-hidden border border-[#DDD5C5] bg-[#EFE9DC]">
                <EditorialImage
                  src={GENERATED_IMAGES.lagosHq}
                  alt="Contemporary corporate headquarters in Ikeja, Lagos"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 3 Pillars of Excellence on White Band */}
      <section className="bg-white border-y border-[#DDD5C5] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXCELLENCE_PILLARS.map((item, idx) => (
            <EditorialReveal key={item.title} variant="fadeInUp" delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="h-full bg-[#F6F2EA] border border-[#DDD5C5] hover:border-[#A67C2E]/60 p-8 transition-colors"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#A67C2E]">
                  {item.index} / Ethos
                </span>
                <h2 className="mt-3 font-display text-3xl font-light text-[#14120F]">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#5E584F]">
                  {item.description}
                </p>
              </motion.div>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* Excellence in Delivery + Counters */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <EditorialReveal variant="fadeInLeft">
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                Track Record
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-light tracking-[-0.02em] text-[#14120F]">
                Excellence in <span className="italic">Execution</span>
              </h2>
              <p className="mt-5 text-base font-light leading-[1.7] text-[#5E584F]">
                We bridge the gap between high-level strategic intent and day-to-day operational discipline. Every engagement is structured around clear governance, financial viability, and measurable capability transfer.
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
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
        </div>
      </section>

      {/* Practice Pillars Summary with Scroll-Scale Media on White Band */}
      <section className="bg-white border-y border-[#DDD5C5] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 min-h-[320px]">
            <ScrollScaleBackdrop
              src={GENERATED_IMAGES.advisory}
              alt="Executive leadership coaching session at Teoaris Consulting"
              className="w-full h-full min-h-[320px]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-[#F6F2EA] border border-[#DDD5C5] p-6 hover:border-[#A67C2E]/60 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-light text-[#14120F]">
                    <span className="font-mono text-xs text-[#A67C2E] mr-2.5">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A67C2E] hover:text-[#14120F] underline underline-offset-4 cursor-pointer shrink-0 transition-colors"
                  >
                    Details
                  </button>
                </div>
                <p className="mt-2.5 text-sm font-light text-[#5E584F]">
                  {pillar.offerings.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered Principles: 01 Vision, 02 Values, 03 Mission */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 lg:py-24">
        <EditorialReveal variant="fadeInDown">
          <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
            Foundation
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-light tracking-[-0.02em] text-[#14120F]">
            Guiding <span className="italic">Principles</span>
          </h2>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {FIRM_PRINCIPLES.map((principle, idx) => (
            <EditorialReveal key={principle.number} variant="fadeInUp" delay={idx * 0.1}>
              <div className="h-full bg-white border border-[#DDD5C5] p-8">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#A67C2E] tabular-nums">
                  {principle.number} / Principle
                </div>
                <h3 className="mt-3 font-display text-3xl font-light text-[#14120F]">
                  {principle.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm font-light leading-relaxed text-[#5E584F]">
                  {principle.content.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 bg-[#A67C2E] rounded-full shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
