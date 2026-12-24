import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { KKLogoWordmark } from '../brand/KKMark';

const NAV_ITEMS = [
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Work', to: '/work' },
  { label: 'Process', to: '/how-we-work' },
  { label: 'About', to: '/about' },
  { label: 'Careers', to: '/careers' },
];

export function Navbar({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 px-5 sm:px-8 lg:px-12 xl:px-[120px] py-4 ${
          scrolled ? 'shadow-[0_8px_24px_-12px_rgba(6,36,76,0.12)] border-b border-[#D9E2EF]/70' : ''
        }`}
      >
        <div className="kk-container flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center rounded-[12px] py-1 focus-visible:outline-2 focus-visible:outline-[#073A78]"
            aria-label="KK CodeVera Home"
          >
            <KKLogoWordmark />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-[14px] py-[10px] rounded-[12px] text-[15px] font-medium leading-[1.5] transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EEF3FA] text-[#073A78]'
                      : 'text-[#06244C] hover:bg-[#EEF3FA]/70 hover:text-[#073A78]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search site"
              title="Search services, projects and blog (Ctrl+K)"
              className="p-[10px] rounded-[12px] text-[#06244C] hover:bg-[#EEF3FA] hover:text-[#073A78] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            {!isHome && (
              <Link
                to="/contact"
                className="ml-1 inline-flex items-center justify-center bg-[#8DBB26] hover:bg-[#7AA61D] active:scale-[0.98] text-[#06244C] font-medium text-[15px] px-5 py-[11px] rounded-[12px] transition-all duration-200 whitespace-nowrap"
              >
                Get a quote
              </Link>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open full navigation menu"
              className="ml-1 inline-flex items-center gap-2 px-3 py-[10px] rounded-[12px] border border-[#D9E2EF] text-[#06244C] hover:bg-[#EEF3FA] text-[14px] font-medium transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </nav>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search site"
              className="p-2.5 rounded-[12px] border border-[#D9E2EF] text-[#06244C] hover:bg-[#EEF3FA]"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] border border-[#D9E2EF] bg-white text-[#06244C] font-medium text-[15px] hover:bg-[#EEF3FA]"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Site menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#06244C]/45 backdrop-blur-[2px]"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[360px] h-full bg-white shadow-2xl p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <KKLogoWordmark />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] border border-[#D9E2EF] text-[#06244C] font-medium text-[14px] hover:bg-[#EEF3FA] transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>

                <nav className="flex flex-col gap-2" aria-label="Drawer navigation">
                  {[
                    { label: 'Home', to: '/' },
                    ...NAV_ITEMS,
                    { label: 'Blog', to: '/blog' },
                    { label: 'Contact', to: '/contact' },
                  ].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `px-5 py-3.5 rounded-[14px] text-[17px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EEF3FA] text-[#073A78] font-semibold'
                            : 'text-[#06244C] hover:bg-[#F1F7E4]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#D9E2EF] space-y-3">
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[16px] px-6 py-3 rounded-[12px] transition-colors"
                >
                  Get a free quote
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#D9E2EF] hover:bg-[#EEF3FA] text-[#06244C] font-medium text-[14px] px-5 py-2.5 rounded-[12px] transition-colors"
                >
                  <Shield className="w-4 h-4 text-[#073A78]" aria-hidden="true" />
                  <span>Staff Admin Panel</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
