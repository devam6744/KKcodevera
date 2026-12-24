import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KKMark } from '../components/brand/KKMark';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page not found', 'The page you requested could not be found.');

  return (
    <PageTransition>
      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-24 md:py-36 bg-white">
        <div className="kk-container flex flex-col items-center text-center gap-6">
          <KKMark className="w-[120px] h-[110px]" />
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3F6609]">
            404 Error
          </p>
          <h1 className="font-heading font-bold text-[36px] sm:text-[42px] text-[#073A78]">
            Page not found
          </h1>
          <p className="font-sans text-[17px] text-[#4E5D75] max-w-[440px]">
            The link you followed may have moved or does not exist. Let us take you back home.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[15px] px-6 py-3 rounded-[12px] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
