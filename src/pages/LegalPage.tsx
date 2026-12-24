import { PageBanner } from '../components/common/PageBanner';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const { db } = useStore();
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
  const body = isPrivacy ? db.settings.privacyText : db.settings.termsText;

  usePageMeta(title, `${db.settings.companyName} ${title}`);

  return (
    <PageTransition>
      <PageBanner
        eyebrow="Legal"
        title={title}
        subtitle={`How ${db.settings.companyName} handles data, enquiries, and project proposals.`}
      />

      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="max-w-[820px] mx-auto bg-white border border-[#D9E2EF] rounded-[20px] p-8 space-y-5">
          <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
          <p className="text-[16px] leading-[1.75] text-[#06244C] whitespace-pre-line">{body}</p>
          <div className="pt-4 border-t border-[#D9E2EF] text-[14px] text-[#4E5D75]">
            Questions? Write to{' '}
            <a href={`mailto:${db.settings.email}`} className="text-[#073A78] underline">
              {db.settings.email}
            </a>
            .
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
