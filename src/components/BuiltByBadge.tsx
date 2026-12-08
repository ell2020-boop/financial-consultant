import React, { useEffect, useRef, useState } from 'react';
import { Code2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// Edit your name, email, and portfolio link here:
export const BUILT_BY_CONFIG = {
  name: 'Fortune Allwell',
  email: 'fortuneallwell2020@gmail.com',
  portfolioUrl: 'https://Flameweave.vercel.app',
  siteName: 'Teoaris Consulting',
};

export function BuiltByBadge() {
  const [ready, setReady] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [contactFormVisible, setContactFormVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Fade in with gentle slide-up 3 seconds after page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setReady(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  // Hide badge while the contact form is visible on screen
  useEffect(() => {
    let intersectionObserver: IntersectionObserver | null = null;

    const attachObserver = () => {
      if (intersectionObserver) {
        intersectionObserver.disconnect();
        intersectionObserver = null;
      }

      const target = document.querySelector('[data-contact-form="true"]');
      if (!target) {
        setContactFormVisible(false);
        return;
      }

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const isVisible = entries.some((entry) => entry.isIntersecting);
          setContactFormVisible(isVisible);
          if (isVisible) {
            setExpanded(false);
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(target);
    };

    attachObserver();

    const mutationObserver = new MutationObserver(() => {
      attachObserver();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      if (intersectionObserver) {
        intersectionObserver.disconnect();
      }
    };
  }, []);

  // Close when clicking/tapping outside or pressing Escape
  useEffect(() => {
    if (!expanded) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [expanded]);

  const mailtoHref = `mailto:${BUILT_BY_CONFIG.email}?subject=${encodeURIComponent(
    `Website inquiry (from ${BUILT_BY_CONFIG.siteName} site)`
  )}&body=${encodeURIComponent(
    `Hi ${BUILT_BY_CONFIG.name.split(' ')[0]},\n\nI visited the ${BUILT_BY_CONFIG.siteName} website and would like to discuss building a website for my business.`
  )}`;

  const shouldRender = ready && !contactFormVisible;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[12px] left-[12px] z-50"
        >
          <AnimatePresence mode="wait">
            {!expanded ? (
              <motion.button
                key="collapsed-pill"
                type="button"
                aria-label={`Built by ${BUILT_BY_CONFIG.name} — open inquiry card`}
                aria-expanded={false}
                onClick={() => setExpanded(true)}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-[6px] rounded-full bg-[rgba(0,0,0,0.6)] backdrop-blur-xs text-[#F7F3E8] text-[12px] leading-none px-[12px] py-[7px] cursor-pointer hover:bg-[rgba(0,0,0,0.78)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
              >
                <Code2 size={14} className="shrink-0" aria-hidden="true" />
                <span className="hidden min-[340px]:inline whitespace-nowrap">
                  Built by {BUILT_BY_CONFIG.name}
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded-card"
                role="dialog"
                aria-label={`Contact ${BUILT_BY_CONFIG.name}`}
                initial={{ opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-[215px] bg-[#16241c] border border-[#F7F3E8]/20 rounded-[12px] p-[12px] shadow-xl"
              >
                {/* Top row: Prompt text + Close button */}
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] leading-[1.35] text-[#F7F3E8] font-normal">
                    Want a website like this for your business?
                  </p>
                  <button
                    type="button"
                    aria-label="Close Built by card"
                    onClick={() => setExpanded(false)}
                    className="text-[#F7F3E8]/70 hover:text-[#F7F3E8] transition-colors shrink-0 p-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A3E635] rounded"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </div>

                {/* Stacked action buttons */}
                <div className="mt-[10px] flex flex-col gap-[6px]">
                  <a
                    href={mailtoHref}
                    className="w-full text-center text-[12px] font-medium leading-none p-[8px] rounded-[8px] bg-[#A3E635] text-[#0F2A1D] hover:brightness-95 transition-all"
                  >
                    Email me
                  </a>
                  <a
                    href={BUILT_BY_CONFIG.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center text-[12px] font-normal leading-none p-[8px] rounded-[8px] bg-transparent border border-[#F7F3E8]/40 text-[#F7F3E8] hover:border-[#F7F3E8]/75 transition-colors"
                  >
                    View my work
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
