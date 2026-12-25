import { motion } from 'framer-motion';
import { KKMark } from '../brand/KKMark';

interface PageBannerProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  showMark?: boolean;
  subtleMark?: boolean;
}

export function PageBanner({
  title,
  subtitle,
  eyebrow,
  showMark = true,
  subtleMark = false,
}: PageBannerProps) {
  return (
    <section className="w-full bg-gradient-to-r from-[#EEF3FA] to-[#F1F7E4] px-5 sm:px-8 lg:px-12 xl:px-[120px] py-12 md:py-14 overflow-hidden">
      <div className="kk-container flex items-center justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[820px]"
        >
          {eyebrow && (
            <p className="font-sans font-medium text-[13px] uppercase tracking-[0.08em] text-[#3F6609] mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading font-bold text-[36px] sm:text-[44px] md:text-[48px] leading-[1.18] text-[#073A78]">
            {title}
          </h1>
          <p className="font-sans text-[17px] md:text-[20px] leading-[1.5] text-[#4E5D75] mt-3 max-w-[720px]">
            {subtitle}
          </p>
        </motion.div>

        {showMark && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: subtleMark ? 0.15 : 1, scale: 1 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="hidden sm:block shrink-0"
          >
            <KKMark className="w-[116px] h-[106px] md:w-[150px] md:h-[138px]" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
