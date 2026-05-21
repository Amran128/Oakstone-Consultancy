import { useState } from 'react';
import { PageId } from '../types';
import { Menu, X, Shield, PhoneCall } from 'lucide-react';

interface NavigationProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  onOpenSimulator: () => void;
}

export default function Navigation({ currentPage, setCurrentPage, onOpenSimulator }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'mortgage', label: 'Mortgage Advisory' },
    { id: 'consultancy', label: 'Business Consultancy' },
    { id: 'about', label: 'Who We Are' },
    { id: 'insights', label: 'Insights [CMS]' },
    { id: 'contact', label: 'Contact & Book' },
  ];

  const handleNavigate = (id: PageId) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 bg-brand-emerald-deep text-brand-ivory border-b border-brand-emerald-mid/20 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <button 
            id="nav-logo-btn"
            onClick={() => handleNavigate('home')} 
            className="flex items-center space-x-3 text-left focus:outline-none group"
          >
            {/* Minimal boutique logomark - the only graphic device allowed */}
            <div className="w-10 h-10 border border-brand-emerald-mid flex items-center justify-center rotate-45 group-hover:bg-brand-emerald-mid transition-all duration-300">
              <Shield className="-rotate-45 w-5 h-5 text-brand-ivory" strokeWidth={1.5} />
            </div>
            <div>
              <span className="font-serif text-xl tracking-widest block font-medium uppercase leading-none">
                Oakstone
              </span>
              <span className="text-[10px] tracking-[0.25em] block uppercase text-brand-linen mt-1">
                Consultancy
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                id={`nav-link-${link.id}`}
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className={`relative py-2 text-sm uppercase tracking-[0.18em] font-medium transition-colors hover:text-white focus:outline-none ${
                  currentPage === link.id ? 'text-white font-semibold' : 'text-brand-linen/80'
                }`}
              >
                {link.label}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-emerald-mid" />
                )}
              </button>
            ))}
          </div>

          {/* CTA & Simulator Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="nav-simulator-btn"
              onClick={onOpenSimulator}
              className="text-xs uppercase tracking-[0.15em] bg-transparent border border-brand-emerald-mid px-4 py-2 rounded-[4px] text-brand-linen hover:bg-brand-emerald-mid hover:text-white transition-all font-medium"
            >
              CRM Pipeline
            </button>
            <button
              id="nav-cta-btn"
              onClick={() => handleNavigate('contact')}
              className="text-xs uppercase tracking-[0.15em] bg-brand-emerald-mid text-brand-ivory px-5 py-2.5 rounded-[4px] hover:bg-white hover:text-brand-emerald-deep font-semibold shadow hover:shadow-lg transition-all"
            >
              Arrange Consultation
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              id="nav-mobile-sim-btn"
              onClick={onOpenSimulator}
              className="text-[10px] uppercase tracking-[0.12em] border border-brand-emerald-mid px-2.5 py-1.5 rounded-[4px] text-brand-linen"
            >
              Pipeline
            </button>
            <button
              id="nav-hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-brand-emerald-mid/20 focus:outline-none"
              aria-expanded="false"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-brand-emerald-deep border-t border-brand-emerald-mid/10">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                id={`nav-mobile-link-${link.id}`}
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className={`block w-full text-left px-4 py-3.5 text-sm uppercase tracking-[0.15em] rounded-md transition-all ${
                  currentPage === link.id
                    ? 'bg-brand-emerald-mid text-white font-semibold'
                    : 'text-brand-linen hover:bg-brand-emerald-mid/20'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 px-4 space-y-3">
              <button
                id="nav-mobile-cta"
                onClick={() => handleNavigate('contact')}
                className="flex items-center justify-center w-full px-4 py-3 border border-transparent text-sm font-medium rounded-[4px] text-brand-emerald-deep bg-brand-ivory hover:bg-brand-linen transition-colors uppercase tracking-[0.1em]"
              >
                <PhoneCall className="w-4 h-4 mr-2" />
                Arrange Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
