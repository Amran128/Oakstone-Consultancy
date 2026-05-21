import { PageId } from '../types';
import { Shield, Mail, Phone, MapPin, Linkedin, HelpCircle } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  onOpenSimulator: () => void;
}

export default function Footer({ setCurrentPage, onOpenSimulator }: FooterProps) {
  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-emerald-deep text-brand-ivory border-t border-brand-emerald-mid/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border border-brand-emerald-mid flex items-center justify-center rotate-45">
                <Shield className="-rotate-45 w-4 h-4 text-brand-ivory" strokeWidth={1.5} />
              </div>
              <div>
                <span className="font-serif text-lg tracking-widest block font-medium uppercase leading-none">
                  Oakstone
                </span>
                <span className="text-[9px] tracking-[0.25em] block uppercase text-brand-linen mt-0.5">
                  Consultancy
                </span>
              </div>
            </div>
            <p className="text-xs text-brand-linen/75 leading-relaxed pt-2 font-serif italic text-pretty">
              "Boutique private-client advisory serving discerning investors and financial institutions expecting structured execution with absolute discretion."
            </p>
            <div className="pt-2 flex items-center space-x-3 text-brand-linen/80">
              <span className="text-xs uppercase tracking-[0.15em]">HQ: Dubai, UAE</span>
            </div>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-white mb-6 pb-2 border-b border-brand-emerald-mid/10">
              Our Portfolios
            </h4>
            <ul className="space-y-3.5">
              <li>
                <button 
                  onClick={() => handleNavigate('mortgage')} 
                  className="text-xs text-brand-linen/80 hover:text-white transition-colors text-left uppercase tracking-wider"
                >
                  Mortgage & Finance
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigate('consultancy')} 
                  className="text-xs text-brand-linen/80 hover:text-white transition-colors text-left uppercase tracking-wider"
                >
                  Business Consultancy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigate('insights')} 
                  className="text-xs text-brand-linen/80 hover:text-white transition-colors text-left uppercase tracking-wider"
                >
                  Insights & Market Reports
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenSimulator} 
                  className="text-xs text-brand-emerald-mid hover:text-brand-linen transition-colors text-left uppercase tracking-wider font-semibold"
                >
                  CRM Pipeline Tracker
                </button>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-white mb-6 pb-2 border-b border-brand-emerald-mid/10">
              Consultancy
            </h4>
            <ul className="space-y-3.5">
              <li>
                <button 
                  onClick={() => handleNavigate('about')} 
                  className="text-xs text-brand-linen/80 hover:text-white transition-colors text-left uppercase tracking-wider"
                >
                  Executive Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigate('about')} 
                  className="text-xs text-brand-linen/80 hover:text-white transition-colors text-left uppercase tracking-wider"
                >
                  Operating Philosophy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigate('contact')} 
                  className="text-xs text-brand-linen/80 hover:text-white transition-colors text-left uppercase tracking-wider"
                >
                  Schedule Appointment
                </button>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-white mb-6 pb-2 border-b border-brand-emerald-mid/10">
              Private Channel
            </h4>
            <ul className="space-y-4 text-xs text-brand-linen/85">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 text-brand-emerald-mid mr-3.5 shrink-0 mt-0.5" />
                <span>The Gate Precinct, Building 3, Level 5, Dubai International Financial Centre (DIFC), UAE</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-brand-emerald-mid mr-3.5 shrink-0" />
                <span>+971 (0) 4 482 9200</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 text-brand-emerald-mid mr-3.5 shrink-0" />
                <span>contact@oakstone.ae</span>
              </li>
              <li className="pt-2 flex space-x-3">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  referrerPolicy="no-referrer" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full border border-brand-emerald-mid/30 flex items-center justify-center hover:bg-brand-emerald-mid hover:text-white transition-all text-brand-linen"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="pt-8 border-t border-brand-emerald-mid/10 text-[10px] text-brand-linen/60 leading-relaxed grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p>© {new Date().getFullYear()} Oakstone Consultancy. All rights reserved.</p>
            <p className="mt-1">
              Currently operating interim structures under squarespace and webflow staging frameworks. General inquiries routed via registered UAE agents.
            </p>
          </div>
          <div className="md:text-right space-y-1">
            <p>
              Regulatory Notice: Oakstone Consultancy is a private advisory agency. Real estate financing deals are structured through UAE central bank licensed lending banks. Consultancy and licensing advisories are executed inside the free zones by approved corporate service partners.
            </p>
            <p className="text-brand-linen/40 italic">
              Designed as requested in May 2025 development brief.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
