import { MessageCircle } from 'lucide-react';
import { useStore } from '../../data/store';

export function WhatsAppButton() {
  const { db } = useStore();
  const digits = db.settings.whatsappNumber.replace(/[^\d]/g, '');
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    'Hello KK CodeVera, I would like to discuss a software project.',
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 bg-[#06244C] hover:bg-[#073A78] text-white px-4 py-3 rounded-full shadow-[0_14px_28px_-8px_rgba(6,36,76,0.38)] border border-[#8DBB26]/50 transition-all duration-200 hover:-translate-y-0.5"
    >
      <span className="w-7 h-7 rounded-full bg-[#8DBB26] text-[#06244C] inline-flex items-center justify-center">
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline font-sans font-medium text-[14px]">WhatsApp us</span>
    </a>
  );
}
