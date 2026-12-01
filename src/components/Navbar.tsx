import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cog, Menu, X, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppLink } from '../data/workshopData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/machinery', label: 'Machinery' },
  { to: '/projects', label: 'Projects' },
  { to: '/quote', label: 'Request Quote' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 border-b border-azure-800 bg-azure-900/95 text-white backdrop-blur-md">
      {/* Top contact strip */}
      <div className="border-b border-azure-800/80 bg-azure-950 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="font-medium text-orange-200">
            Conventional Manual Machining &amp; Industrial Job Work Specialists
          </p>
          <div className="flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-1.5 transition hover:text-orange-400"
            >
              <Phone className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              <span>+91 98765 43210</span>
            </a>
            <a
              href={buildWhatsAppLink('Hello Accurate Milling Works, I would like to discuss a machining job.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-orange-300 transition hover:text-orange-200"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-300 transition hover:text-orange-400"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-azure-950 shadow-md shadow-orange-500/20 transition group-hover:bg-orange-400">
            <Cog className="h-6 w-6 animate-[spin_18s_linear_infinite]" aria-hidden="true" />
          </div>
          <div>
            <span className="block font-display text-lg font-bold tracking-tight text-white">
              Accurate Milling Works
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-orange-300">
              Precision Engineering
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-orange-500/15 text-orange-300 ring-1 ring-orange-500/40'
                    : 'text-slate-200 hover:bg-azure-800 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/quote"
            className="ml-3 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-azure-950 shadow-sm transition hover:bg-orange-400"
          >
            Upload Drawing
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-azure-700 bg-azure-800 text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Primary"
          className="border-t border-azure-800 bg-azure-950 px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="space-y-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-4 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-orange-500 text-azure-950 font-semibold'
                        : 'text-slate-200 hover:bg-azure-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg border border-azure-700 px-4 py-2.5 text-center text-sm font-medium text-orange-200 hover:bg-azure-800"
              >
                Admin Dashboard
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
