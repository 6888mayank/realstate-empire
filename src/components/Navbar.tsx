import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

type NavItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Residential',
    href: '/residential',
    hasDropdown: true,
    children: [
      { label: 'All Residential', href: '/residential' },
      { label: 'Luxury Apartments', href: '/residential' },
      { label: 'Villas & Mansions', href: '/residential' },
      { label: 'Residential Plots', href: '/residential' },
      { label: 'Ready-to-Move', href: '/residential' },
    ],
  },
  {
    label: 'Commercial',
    href: '/commercial',
    hasDropdown: true,
    children: [
      { label: 'All Commercial', href: '/commercial' },
      { label: 'Office Spaces', href: '/commercial' },
      { label: 'Retail Shops', href: '/commercial' },
      { label: 'Corporate IT Parks', href: '/commercial' },
    ],
  },
  {
    label: 'Investment',
    href: '/investment',
    hasDropdown: true,
    children: [
      { label: 'Pre-Leased Commercial', href: '/investment' },
      { label: 'Growth Corridors', href: '/investment' },
      { label: 'Investment Due Diligence', href: '/investment' },
    ],
  },
  { label: 'Locations', href: '/locations' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-900/95 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-md py-3'
          : 'bg-navy-900/60 backdrop-blur-sm py-4'
      }`}
    >
      <div className="mx-auto flex max-w-8xl items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center gap-4 xl:gap-5">
          <BrandLogo variant="navbar" />
          <div className="hidden h-7 w-px bg-gold-300/30 2xl:block" />
          <div className="hidden text-[10px] font-semibold uppercase tracking-widest text-gold-300 2xl:block">
            Fostering Trust, Transparency &amp; Value
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center lg:flex lg:gap-1.5 xl:gap-2.5 2xl:gap-3.5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.href);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.href}
                  className={`group flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12.5px] xl:text-[13px] font-medium tracking-[0.02em] transition-all duration-200 ${
                    isActive
                      ? 'bg-gold-300/10 text-gold-300 font-semibold'
                      : 'text-mist hover:bg-white/[0.04] hover:text-gold-200'
                  }`}
                >
                  <span className="relative">
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-gold-300 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </span>
                  {item.hasDropdown && (
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-300 ${
                        openDropdown === item.label ? 'rotate-180 text-gold-300' : 'opacity-70'
                      }`}
                    />
                  )}
                </Link>
                {item.hasDropdown && item.children && (
                  <div
                    className={`absolute left-0 top-full pt-2 transition-all duration-300 ${
                      openDropdown === item.label
                        ? 'visible opacity-100 translate-y-0'
                        : 'invisible opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="min-w-52 overflow-hidden rounded-xl border border-gold-300/20 bg-navy-900/98 p-1.5 shadow-2xl backdrop-blur-md">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className="block rounded-lg px-3 py-2 text-xs xl:text-[13px] text-mist transition-colors hover:bg-navy-800 hover:text-gold-300"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-gold-300 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy-900 transition-all duration-300 hover:bg-gold-200 hover:shadow-[0_0_20px_rgba(224,176,100,0.4)]"
          >
            Enquire Now
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-md p-2 text-ivory lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-navy-900/98 backdrop-blur-md transition-[max-height,opacity] duration-500 lg:hidden ${
          mobileOpen ? 'max-h-[90vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="max-h-[80vh] overflow-y-auto px-5 py-4">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-navy-700/60">
              <div className="flex items-center justify-between">
                <Link
                  to={item.href}
                  onClick={() => !item.hasDropdown && setMobileOpen(false)}
                  className="block py-3.5 text-base font-medium text-ivory hover:text-gold-300"
                >
                  {item.label}
                </Link>
                {item.hasDropdown && (
                  <button
                    onClick={() =>
                      setMobileExpanded((p) => (p === item.label ? null : item.label))
                    }
                    className="p-2 text-mist"
                    aria-label="Expand"
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        mobileExpanded === item.label ? 'rotate-180 text-gold-300' : ''
                      }`}
                    />
                  </button>
                )}
              </div>
              {item.hasDropdown && item.children && (
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    mobileExpanded === item.label ? 'max-h-96 pb-2' : 'max-h-0'
                  }`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 pl-4 text-sm text-mist hover:text-gold-300"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold-300 px-5 py-3 text-sm font-semibold text-navy-900"
          >
            Enquire Now <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
