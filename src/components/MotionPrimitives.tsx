import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Compass } from 'lucide-react';

export type RevealVariant =
  | 'fadeInDown'
  | 'fadeInLeft'
  | 'fadeInRight'
  | 'fadeInUp'
  | 'slideInRight'
  | 'bounceInDown'
  | 'bounceInUp';

interface EditorialRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const VARIANT_CONFIG: Record<
  RevealVariant,
  {
    initial: { opacity: number; x?: number; y?: number; scale?: number };
    animate: { opacity: number; x?: number; y?: number; scale?: number };
    transition: Record<string, unknown>;
  }
> = {
  fadeInDown: {
    initial: { opacity: 0, y: -24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
  },
  fadeInUp: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] },
  },
  fadeInRight: {
    initial: { opacity: 0, x: 32 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] },
  },
  slideInRight: {
    initial: { opacity: 0, x: 48 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
  bounceInDown: {
    initial: { opacity: 0, y: -28, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { type: 'spring', stiffness: 165, damping: 20, mass: 0.9 },
  },
  bounceInUp: {
    initial: { opacity: 0, y: 28, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { type: 'spring', stiffness: 165, damping: 20, mass: 0.9 },
  },
};

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#D4B475] z-50 pointer-events-none"
    />
  );
}

export function EditorialReveal({
  children,
  variant = 'fadeInUp',
  delay = 0,
  className = '',
}: EditorialRevealProps) {
  const cfg = VARIANT_CONFIG[variant];
  return (
    <motion.div
      initial={cfg.initial}
      whileInView={cfg.animate}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...cfg.transition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MouseTiltPanel({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(rotateY, { stiffness: 180, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 5.0);
    rotateY.set(px * 5.0);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        transformPerspective: 900,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollScaleBackdrop({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.0, 1.08, 1.0]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border border-[#DDD5C5] bg-[#EFE9DC] ${className}`}
    >
      <motion.div style={{ scale }} className="w-full h-full">
        <EditorialImage src={src} alt={alt} className="w-full h-full object-cover" />
      </motion.div>
    </div>
  );
}

export function ScrollTranslateBanner({
  imageSrc,
  imageAlt,
  kicker,
  title,
  subtitle,
  ctaLabel,
  onCtaClick,
}: {
  imageSrc: string;
  imageAlt: string;
  kicker?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onCtaClick: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const translateX = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[70vh] w-full overflow-hidden flex items-center justify-center bg-[#0E0D0B]"
    >
      <motion.div
        style={{ x: smoothMouseX, y: smoothMouseY, scale: 1.07 }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <EditorialImage
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/90 via-[#0E0D0B]/60 to-[#0E0D0B]/50"
      />

      <div className="relative z-10 w-full px-6 md:px-14 py-20 text-center flex flex-col items-center justify-center">
        {kicker && (
          <span className="mb-4 text-[11px] font-mono uppercase tracking-[0.26em] text-[#D4B475] font-medium">
            {kicker}
          </span>
        )}
        <motion.h2
          style={{ x: translateX }}
          className="font-display text-[42px] sm:text-[58px] lg:text-[76px] font-light leading-[1.0] tracking-[-0.02em] text-[#F6F2EA] text-balance max-w-5xl"
        >
          {title}
        </motion.h2>
        <p className="mt-5 max-w-xl text-base md:text-lg font-light text-[#E6DFD1] leading-relaxed">
          {subtitle}
        </p>
        <button
          type="button"
          onClick={onCtaClick}
          className="mt-9 teoaris-btn-light cursor-pointer"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  label,
  context,
}: {
  value: number;
  suffix?: string;
  label: string;
  context: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 40;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplay(Math.round(value * progress));
      if (frame >= totalFrames) {
        setDisplay(value);
        window.clearInterval(timer);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="bg-white border border-[#DDD5C5] p-8 hover:border-[#A67C2E]/60 transition-colors"
    >
      <div className="font-display text-[48px] md:text-[58px] font-light leading-none tracking-tight text-[#14120F] tabular-nums">
        {display}
        <span className="text-[#A67C2E]">{suffix}</span>
      </div>
      <div className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#14120F]">
        {label}
      </div>
      <div className="mt-1.5 text-xs font-light text-[#5E584F]">{context}</div>
    </div>
  );
}

export function EditorialImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E0D0B] via-[#1C1A16] to-[#14120F] text-[#F6F2EA] p-6 ${className}`}
      >
        <Compass className="w-8 h-8 text-[#D4B475] opacity-80 mb-3" strokeWidth={1.25} />
        <span className="text-xs font-light tracking-wide text-center opacity-80 max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
