import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { KKMark } from '../components/brand/KKMark';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function RequestSentPage() {
  usePageMeta('Request sent', 'Thank you. We will reply to the email you entered.');
  const location = useLocation();
  const state = location.state as { email?: string } | null;

  return (
    <PageTransition>
      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-24 md:py-36 bg-white">
        <div className="kk-container flex flex-col items-center text-center gap-6">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <KKMark className="w-[140px] h-[128.8px]" />
          </motion.div>

          <div className="inline-flex items-center gap-2 bg-[#F1F7E4] text-[#3F6609] px-4 py-1.5 rounded-full text-[14px] font-medium">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Confirmation saved</span>
          </div>

          <h1 className="font-heading font-bold text-[36px] sm:text-[42px] leading-[1.2] text-[#073A78]">
            Request sent
          </h1>

          <p className="font-sans text-[18px] leading-[1.5] text-[#4E5D75] max-w-[460px]">
            Thank you. We will reply to{' '}
            <span className="font-medium text-[#06244C]">
              {state?.email ?? 'the email you entered'}
            </span>
            .
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[15px] px-6 py-3 rounded-[12px] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center border border-[#D9E2EF] hover:bg-[#EEF3FA] text-[#06244C] font-medium text-[15px] px-6 py-3 rounded-[12px] transition-colors"
            >
              Explore our work
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
