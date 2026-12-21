import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Facebook, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { business } from '../data/business';

const navItems = [
  ['/', 'Home'],
  ['/restaurants', 'Restaurants'],
  ['/menus', 'Menus'],
  ['/how-to-order', 'How to Order'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <header className={`sticky top-0 z-50 border-b transition ${scrolled ? 'border-slate-200 bg-white shadow-sm' : 'border-slate-100 bg-white'}`}>
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2" aria-label="Kuya Pasabuy home">
            <img src="/logo.jpg" alt="" className="h-10 w-10 rounded-xl object-cover" />
            <span className="font-heading text-xl font-extrabold tracking-tight text-slate-950">Kuya<span className="text-blue-700">Pasabuy</span></span>
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {navItems.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `text-sm font-bold transition ${isActive ? 'text-blue-700' : 'text-slate-700 hover:text-slate-950'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <a href={`tel:${business.phoneTel}`} className="hidden min-h-11 items-center gap-2 rounded-full bg-blue-700 px-5 text-sm font-bold text-white shadow-md md:flex">
            <Phone size={17} /> Call to Order
          </a>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-100 bg-white px-4 py-3 md:hidden" aria-label="Mobile navigation">
            {navItems.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                {label}
              </NavLink>
            ))}
            <a href={`tel:${business.phoneTel}`} className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2563eb] text-sm font-bold text-white">
              <Phone size={18} /> Call {business.phoneDisplay}
            </a>
          </nav>
        )}
      </header>

      <main><Outlet /></main>

      <footer className="mt-16 bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <img src="/logo.jpg" alt="" className="h-10 w-10 rounded-xl" />
              <span className="font-heading text-xl font-bold text-white">KuyaPasabuy</span>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">Your local food delivery and pasabuy partner for North and Central Siargao.</p>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-sm font-bold text-white">Explore</h2>
            <div className="grid gap-3 text-sm">
              {navItems.map(([to, label]) => <Link key={to} to={to} className="hover:text-white">{label}</Link>)}
            </div>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-sm font-bold text-white">Contact</h2>
            <a href={`tel:${business.phoneTel}`} className="mb-3 flex items-center gap-2 text-sm text-white"><Phone size={16} /> {business.phoneDisplay}</a>
            <a href={business.whatsapp} target="_blank" rel="noreferrer" className="mb-3 flex items-center gap-2 text-sm hover:text-white"><MessageCircle size={16} /> WhatsApp</a>
            <a href={business.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:text-white"><Facebook size={16} /> Facebook</a>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">&copy; {new Date().getFullYear()} Kuya Pasabuy. All rights reserved.</div>
      </footer>

      <a href={`tel:${business.phoneTel}`} className="fixed bottom-3 left-3 right-3 z-50 flex h-14 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-base font-bold text-white shadow-[0_12px_40px_rgba(15,23,42,.35)] md:hidden" aria-label={`Call Kuya Pasabuy at ${business.phoneDisplay}`}>
        <Phone size={19} /> Call to Order · {business.phoneDisplay}
      </a>
    </div>
  );
}
