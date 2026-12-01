import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(
    ['top', 'what-we-do', 'featured-workshop', 'our-approach', 'about', 'contact'],
    isHome
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (item: (typeof NAV_LINKS)[number]) => {
    setMobileOpen(false);

    if (item.sectionId) {
      if (isHome) {
        const el = document.getElementById(item.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }
      navigate(item.to);
      return;
    }

    navigate(item.to);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const isItemActive = (item: (typeof NAV_LINKS)[number]): boolean => {
    if (item.sectionId === 'our-approach') {
      return isHome && activeSection === 'our-approach';
    }
    if (item.to === '/') {
      return isHome && activeSection !== 'our-approach';
    }
    return location.pathname === item.to;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/12 bg-[#111111]/95 backdrop-blur-md'
          : 'border-b border-white/10 bg-[#111111] text-[#F4F1EC]'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#F4F1EC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0B]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* Uploaded VINURA Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
          className="group flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B52F32]"
          aria-label="VINURA Home"
        >
          <img
            src={SITE_INFO.assets.logo}
            alt="VINURA — Every story starts with someone who listens"
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-12"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`font-mono-label relative cursor-pointer py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B52F32] ${
                  active ? 'text-[#F4F1EC]' : 'text-[#B8B5B0] hover:text-[#F4F1EC]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="vinura-nav-indicator"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#B52F32]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/workshops"
            className="font-mono-label hidden items-center gap-2 rounded-full border border-[#F4F1EC]/35 bg-[#B52F32] px-4 py-2.5 text-[11px] font-medium text-[#F4F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4F1EC] hover:bg-[#D04245] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F1EC] sm:inline-flex"
          >
            <span>Explore Workshops</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F4F1EC] transition-colors hover:border-[#B52F32] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/15 bg-[#111111] lg:hidden"
          >
            <nav className="flex flex-col px-5 py-6 sm:px-8" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, idx) => {
                const active = isItemActive(item);
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    onClick={() => handleNavClick(item)}
                    className={`flex min-h-[48px] items-center justify-between border-b border-white/10 py-3.5 text-left font-display text-2xl font-bold tracking-tight transition-colors ${
                      active ? 'text-[#B52F32]' : 'text-[#F4F1EC] hover:text-[#B52F32]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#B8B5B0]">0{idx + 1}</span>
                  </motion.button>
                );
              })}

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/workshops"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono-label flex min-h-[48px] items-center justify-center gap-2 bg-[#B52F32] px-5 py-3.5 text-xs font-medium text-[#F4F1EC]"
                >
                  <span>Explore Workshops</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label flex min-h-[48px] items-center justify-center gap-2 border border-white/25 px-5 py-3 text-xs text-[#F4F1EC]"
                >
                  <span>WhatsApp {SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
