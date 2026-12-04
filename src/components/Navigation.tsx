import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../public/images/enerquestlogo.png';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  // Clear over the home hero; a floating dark glass bar everywhere else.
  const floating = pathname !== '/' || isScrolled || isOpen;

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${floating ? 'px-2 pt-2 sm:px-4' : ''}`}>
      <div
        className={`mx-auto max-w-7xl border transition-all duration-300 ${
          floating
            ? 'rounded-2xl border-white/10 bg-ink/90 shadow-xl shadow-ink/30 backdrop-blur-md'
            : 'border-transparent'
        }`}
      >
        <div className={`flex items-center justify-between px-3 transition-all duration-300 sm:px-5 ${floating ? 'h-16' : 'h-20'}`}>
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-11 w-11 rounded-xl bg-white object-contain p-1" />
            <span className="font-display text-[15px] font-extrabold leading-tight min-[360px]:text-lg">
              Enerquest Solutions
              <span className="block font-sans text-[11px] font-medium text-orange-300">ISO 9001:2015 Certified</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-white/15 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-accent ml-3 !rounded-full !px-5 !py-2.5 text-sm">
              Request a Quote <span aria-hidden="true">→</span>
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="h-11 w-11 rounded-lg hover:bg-white/10 xl:hidden"
            aria-label="Menu"
            aria-expanded={isOpen}
          >
            <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`} />
          </button>
        </div>

        {isOpen && (
          <div className="max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-white/10 p-3 xl:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-3 font-semibold ${isActive ? 'bg-white/15' : 'text-slate-300'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="btn-accent mt-3 w-full">
              Request a Quote
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
