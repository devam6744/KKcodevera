import { Link } from 'react-router-dom';
import { useStore } from '../../data/store';
import { KKMark } from '../brand/KKMark';

export function Footer() {
  const { db } = useStore();
  const { settings } = db;

  return (
    <footer className="w-full bg-[#06244C] text-white px-5 sm:px-8 lg:px-12 xl:px-[120px] py-10 mt-auto">
      <div className="kk-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <Link to="/" className="inline-flex items-center gap-3 shrink-0 group">
          <KKMark variant="on-dark" className="w-11 h-[40.48px] transition-transform duration-300 group-hover:scale-105" />
          <span className="font-heading font-bold text-[16px] leading-[1.5] text-[#B7DB62]">
            {settings.tagline}
          </span>
        </Link>

        <div className="font-sans text-[14px] leading-[1.5] text-[#C9D8EF] flex flex-wrap items-center gap-x-2 gap-y-1">
          <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
            {settings.email}
          </a>
          <span aria-hidden="true">·</span>
          <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
            {settings.phone}
          </a>
          <span aria-hidden="true">·</span>
          <span>{settings.city}</span>
        </div>

        <div className="font-sans text-[14px] leading-[1.5] text-[#C9D8EF] flex items-center gap-3">
          <Link to="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/terms" className="hover:text-white transition-colors">
            Terms
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/admin" className="hover:text-[#B7DB62] transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
