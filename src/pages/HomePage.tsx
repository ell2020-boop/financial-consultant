import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BUSINESS_INFO,
  CASE_STUDIES,
  GENERATED_IMAGES,
  HERO_SLIDES,
  IMPACT_METRICS,
  PRACTICE_LEADS,
  PageRoute,
} from '../data/teoarisData';
import {
  AnimatedCounter,
  EditorialImage,
  EditorialReveal,
  MouseTiltPanel,
  ScrollScaleBackdrop,
  ScrollTranslateBanner,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-[#F6F2EA] text-[#14120F]">
      {/* SECTION 1: Split-Screen Hero + Auto-Advancing Visual Carousel */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-18 lg:pt-22 lg:pb-26">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Luxury Editorial Serif Headline + Refined Prose + Atelier CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <EditorialReveal variant="fadeInDown">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium mb-5">
                <span>Management Consultancy</span>
                <span aria-hidden="true">·</span>
                <span>Lagos, Nigeria</span>
              </div>
              <h1 className="font-display text-[48px] sm:text-[62px] xl:text-[74px] font-light leading-[0.98] tracking-[-0.02em] text-[#14120F] text-balance">
                Strategic Clarity, <span className="italic">Always.</span>
              </h1>
            </EditorialReveal>

            <EditorialReveal variant="fadeInLeft" delay={0.12}>
              <p className="mt-7 max-w-md text-base md:text-[17px] font-light leading-[1.7] text-[#5E584F]">
                Teoaris Consulting partners with enterprises, founders, and institutions across Nigeria and Africa to bridge the gap between executive ambition and disciplined execution.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/about-us')}
                  className="teoaris-btn-primary cursor-pointer"
                >
                  <span>Explore Firm</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact-us')}
                  className="teoaris-btn-outline cursor-pointer"
                >
                  <span>Book Consultation</span>
                </button>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Auto-Advancing Image Carousel with Hairline Frame */}
          <div className="lg:col-span-7 flex flex-col">
            <EditorialReveal variant="fadeInRight" delay={0.1} className="h-full flex flex-col">
              <div
                onMouseEnter={() => setCarouselPaused(true)}
                onMouseLeave={() => setCarouselPaused(false)}
                className="relative w-full h-[350px] sm:h-[450px] lg:h-[540px] overflow-hidden border border-[#DDD5C5] bg-[#0E0D0B]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <EditorialImage
                      src={currentSlide.image}
                      alt={currentSlide.alt}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/85 via-[#0E0D0B]/20 to-transparent"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Caption & Controls Bar */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8 flex items-end justify-between gap-6">
                  <div className="text-[#F6F2EA] max-w-md">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D4B475] block mb-1.5">
                      0{slideIndex + 1} / Focus Area
                    </span>
                    <p className="font-display text-2xl sm:text-[26px] font-light tracking-tight">
                      {currentSlide.captionTitle}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-light text-[#E6DFD1]">
                      {currentSlide.captionSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous slide"
                      className="w-10 h-10 border border-[#D4B475]/45 bg-[#0E0D0B]/55 text-[#F6F2EA] flex items-center justify-center hover:bg-[#D4B475] hover:text-[#0E0D0B] hover:border-[#D4B475] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next slide"
                      className="w-10 h-10 border border-[#D4B475]/45 bg-[#0E0D0B]/55 text-[#F6F2EA] flex items-center justify-center hover:bg-[#D4B475] hover:text-[#0E0D0B] hover:border-[#D4B475] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Carousel progress indicators */}
              <div className="mt-4 flex items-center justify-between text-xs text-[#8A8175]">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}: ${s.captionTitle}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-[2px] transition-all duration-300 cursor-pointer ${
                        idx === slideIndex
                          ? 'w-12 bg-[#A67C2E]'
                          : 'w-5 bg-[#DDD5C5] hover:bg-[#A67C2E]/60'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono tabular-nums text-[#5E584F]">
                  0{slideIndex + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: "What we do" Split on Crisp White Band with Scroll-Scale Backdrop + Mouse-Tilt Statement */}
      <section className="bg-white border-y border-[#DDD5C5] py-22 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Scroll-driven scaling backdrop + antique gold kicker */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <EditorialReveal variant="fadeInDown">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                <Building2 className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <h5>What We Do · Capabilities</h5>
              </div>
            </EditorialReveal>

            <div className="mt-6 flex-1 min-h-[290px] lg:min-h-[390px]">
              <ScrollScaleBackdrop
                src={GENERATED_IMAGES.workshop}
                alt="Teoaris Consulting strategists conducting an organizational review"
                className="w-full h-full min-h-[290px] lg:min-h-[390px]"
              />
            </div>
          </div>

          {/* Right: Mouse-Tilt Editorial Statement */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <EditorialReveal variant="slideInRight">
              <MouseTiltPanel className="py-2 lg:pl-6">
                <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-light leading-[1.06] tracking-[-0.02em] text-[#14120F] text-balance">
                  Bespoke management advisory shaped for <span className="italic">enduring enterprise value.</span>
                </h2>
              </MouseTiltPanel>
            </EditorialReveal>

            <EditorialReveal variant="fadeInRight" delay={0.12}>
              <p className="mt-6 lg:pl-6 max-w-2xl text-base font-light leading-[1.7] text-[#5E584F]">
                We execute advisory and transformation mandates across Financial Services, Fintech, Consumer Goods, Healthcare, Logistics, Energy, and high-growth Ventures—aligning boardroom vision with measurable unit economics.
              </p>

              <div className="mt-9 lg:pl-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/case-studies')}
                  className="teoaris-btn-primary cursor-pointer"
                >
                  <span>View Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="teoaris-btn-outline cursor-pointer"
                >
                  <span>Explore Capabilities</span>
                </button>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: Advisory Practice & Impact Metrics on Alabaster Canvas */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-22 lg:py-28">
        {/* Section Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#DDD5C5]">
          <EditorialReveal variant="fadeInLeft">
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium block mb-3">
              Advisory Practice · Lagos
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.02em] text-[#14120F]">
              Our <span className="italic">Practice</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal variant="fadeInRight">
            <button
              type="button"
              onClick={() => onNavigate('/contact-us')}
              className="teoaris-btn-primary cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </EditorialReveal>
        </div>

        {/* 2-Column Editorial Spotlight Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {PRACTICE_LEADS.map((lead, idx) => (
            <motion.div
              key={lead.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-[#DDD5C5] hover:border-[#A67C2E]/60 transition-colors p-6 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <EditorialReveal variant="bounceInDown" delay={idx * 0.08}>
                  <div className="overflow-hidden aspect-[4/3] border border-[#DDD5C5] bg-[#EFE9DC]">
                    <EditorialImage
                      src={lead.image}
                      alt={lead.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </EditorialReveal>

                <EditorialReveal variant="bounceInUp" delay={idx * 0.1 + 0.06}>
                  <div className="pt-7">
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A67C2E] font-medium">
                      {lead.role}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-light tracking-tight text-[#14120F]">
                      {lead.name}
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm font-light text-[#5E584F]">
                      {lead.credentials.map((cred) => (
                        <li key={cred} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 bg-[#A67C2E] rounded-full shrink-0" />
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </EditorialReveal>
              </div>

              <div className="mt-7 pt-5 border-t border-[#DDD5C5]">
                <p className="text-sm font-normal text-[#14120F]">{lead.focus}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3-Column Quantified Proof Counters */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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

        {/* Adjacent Proof Case Study Teaser Row */}
        <div className="mt-16 pt-12 border-t border-[#DDD5C5]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                Selected Work
              </span>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-light tracking-tight text-[#14120F]">
                Recent Client Outcomes
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/case-studies')}
              className="text-xs font-mono uppercase tracking-widest font-medium text-[#14120F] hover:text-[#A67C2E] underline underline-offset-4 transition-colors cursor-pointer"
            >
              View All Mandates →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.slice(0, 3).map((cs) => (
              <motion.button
                key={cs.id}
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate('/case-studies')}
                className="text-left group bg-white border border-[#DDD5C5] hover:border-[#A67C2E]/60 p-7 transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="text-[11px] font-mono text-[#8A8175] flex items-center gap-2 uppercase tracking-wider">
                    <span className="text-[#A67C2E] font-medium">{cs.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.timeframe}</span>
                  </div>
                  <div className="mt-3 font-display text-2xl font-normal text-[#14120F] tabular-nums">
                    {cs.headlineMetric}
                  </div>
                  <h4 className="mt-2 font-display text-xl font-light text-[#5E584F] group-hover:text-[#14120F] transition-colors">
                    {cs.title}
                  </h4>
                </div>
                <div className="mt-6 pt-4 border-t border-[#DDD5C5] flex items-center justify-between text-xs font-mono text-[#8A8175]">
                  <span>{cs.location}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#A67C2E] group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Signature 70vh Full-Bleed Scroll-Translate Banner */}
      <ScrollTranslateBanner
        imageSrc={GENERATED_IMAGES.atrium}
        imageAlt="Architectural interior of Teoaris Consulting advisory offices"
        kicker="Private Advisory · Ogba, Ikeja"
        title="Contact Teoaris Consulting"
        subtitle="Schedule an executive consultation with our strategy, transformation, and people advisory partners in Lagos."
        ctaLabel="Start a Conversation"
        onCtaClick={() => onNavigate('/contact-us')}
      />

      {/* SECTION 5: 3-Column Contact Strip on Crisp White Band */}
      <section className="bg-white border-t border-[#DDD5C5] py-18 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <EditorialReveal variant="fadeInDown" delay={0}>
            <div className="h-full bg-[#F6F2EA] border border-[#DDD5C5] p-8">
              <div className="flex items-center gap-2.5 text-[#A67C2E]">
                <Phone className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] font-medium">
                  Call Us
                </h3>
              </div>
              <div className="mt-4 space-y-1 font-mono text-sm text-[#14120F] tabular-nums">
                <a href="tel:+2349056252929" className="hover:text-[#A67C2E] transition-colors block">
                  {BUSINESS_INFO.phones[0]}
                </a>
                <a href="tel:+2347061797947" className="hover:text-[#A67C2E] transition-colors block">
                  {BUSINESS_INFO.phones[1]}
                </a>
              </div>
            </div>
          </EditorialReveal>

          <EditorialReveal variant="fadeInUp" delay={0.08}>
            <div className="h-full bg-[#F6F2EA] border border-[#DDD5C5] p-8">
              <div className="flex items-center gap-2.5 text-[#A67C2E]">
                <Mail className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] font-medium">
                  Email Desk
                </h3>
              </div>
              <p className="mt-4 text-sm font-medium text-[#14120F]">
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#A67C2E] transition-colors underline underline-offset-4"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="mt-1.5 text-xs text-[#5E584F] font-light">
                Advisory responses within one business day
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal variant="fadeInDown" delay={0.14}>
            <div className="h-full bg-[#F6F2EA] border border-[#DDD5C5] p-8">
              <div className="flex items-center gap-2.5 text-[#A67C2E]">
                <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] font-medium">
                  Visit Our Office
                </h3>
              </div>
              <p className="mt-4 text-sm font-light text-[#5E584F] leading-relaxed">
                {BUSINESS_INFO.addressLine1},
                <br />
                {BUSINESS_INFO.addressLine2}
              </p>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
