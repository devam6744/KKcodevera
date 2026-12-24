import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition, ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

const PROCESS_STEPS = [
  {
    step: '1',
    title: 'Talk',
    summary: 'You share your goal.',
    detail: 'We listen to your business workflow in plain words and clarify scope, budget, and launch date.',
  },
  {
    step: '2',
    title: 'Design',
    summary: 'You review the screens.',
    detail: 'You click through realistic Figma screens and approve the exact layout before coding starts.',
  },
  {
    step: '3',
    title: 'Build',
    summary: 'You get weekly updates.',
    detail: 'We ship working milestones every week so you can test real progress and give feedback early.',
  },
  {
    step: '4',
    title: 'Launch',
    summary: 'We publish and support it.',
    detail: 'We deploy with HTTPS, automated backups, and stay available for fixes, updates, and improvements.',
  },
];

export function ProcessPage() {
  usePageMeta('How we work', 'Four clear steps from first conversation to launch and support.');
  const { db } = useStore();
  const faqs = [...db.faqs].sort((a, b) => a.order - b.order);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <PageTransition>
      <PageBanner title="How we work" subtitle="Four steps, and you approve each one." />

      <ScrollRevealSection
        staggerSelector=".step-item"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white"
      >
        <div className="kk-container space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="step-item kk-card-hover bg-white border border-[#D9E2EF] rounded-[20px] p-6 flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded-[12px] bg-[#EEF3FA] text-[#073A78] font-heading font-bold text-[20px] inline-flex items-center justify-center">
                  {item.step}
                </div>
                <h2 className="font-heading font-bold text-[22px] text-[#073A78]">
                  {item.title}
                </h2>
                <p className="font-sans font-medium text-[16px] text-[#06244C]">{item.summary}</p>
                <p className="font-sans text-[14px] leading-[1.55] text-[#4E5D75]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
                Common questions
              </h2>
              <Link
                to="/contact"
                className="bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[15px] px-6 py-2.5 rounded-[12px] transition-colors"
              >
                Ask us directly
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white border border-[#D9E2EF] rounded-[20px] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full p-6 text-left flex items-start justify-between gap-4 hover:bg-[#EEF3FA]/40 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                        <h3 className="font-heading font-bold text-[19px] text-[#073A78]">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#073A78] shrink-0 mt-2 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 text-[15px] leading-[1.6] text-[#4E5D75]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollRevealSection>
    </PageTransition>
  );
}
