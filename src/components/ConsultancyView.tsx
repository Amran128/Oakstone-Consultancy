import { PageId } from '../types';
import { BUSINESS_SERVICES } from '../data';
import { Shield, Briefcase, HelpCircle, ArrowRight, TrendingUp, CheckCircle, Network } from 'lucide-react';

interface ConsultancyViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function ConsultancyView({ setCurrentPage }: ConsultancyViewProps) {
  return (
    <div className="bg-brand-ivory text-brand-charcoal min-h-screen">
      {/* Hero Section - Deep Emerald Background as requested by brand rules */}
      <section className="relative bg-brand-emerald-deep text-brand-ivory py-24 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
            alt="DIFC Office District Building"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 premium-gradient-overlay" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-linen font-semibold bg-brand-emerald-mid/30 px-3 py-1 rounded-[4px] inline-block">
            DIVISION 02 / CORPORATE LICENSING
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-white leading-tight">
            Financial Services <span className="italic">Business</span> Consultancy
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-brand-linen/90 max-w-2xl font-light leading-relaxed text-pretty font-sans">
            Specialist regulatory and operational management consultancy helping wealth advisory boutiques, family offices, and fintech firms launch, validate, and optimize in DFSA, DIFC, and FSRA (ADGM) jurisdictions.
          </p>
        </div>
      </section>

      {/* Corporate Value Strip */}
      <section className="py-16 bg-brand-linen border-b border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-brand-emerald-deep text-brand-ivory rounded-[4px]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-brand-charcoal">DFSA Compliance Excellence</h3>
              <p className="text-xs text-brand-warmgrey leading-relaxed mt-1 font-light">
                We align systems with domestic regulator standards, ensuring quick regulatory greenlights.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-brand-emerald-deep text-brand-ivory rounded-[4px]">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-brand-charcoal">Agile System Orchestrate</h3>
              <p className="text-xs text-brand-warmgrey leading-relaxed mt-1 font-light">
                Outsource MLRO reporting rules, client onboarding checklists (KYC/AML), and SaaS tool sets.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-brand-emerald-deep text-brand-ivory rounded-[4px]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-brand-charcoal">Strategic M&A Intermediary</h3>
              <p className="text-xs text-brand-warmgrey leading-relaxed mt-1 font-light">
                Consolidate your local operations or find private capital partners in Middle East setups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Service Entries Section - Staggered beautiful grid alignments with high spacing */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
              MANAGEMENT MATRIX
            </span>
            <h2 className="text-3xl font-serif font-light text-brand-charcoal">
              Targeted Corporate Operations Supporting Dubai Expansion
            </h2>
            <div className="w-12 h-0.5 bg-brand-emerald-mid mx-auto rounded" />
          </div>

          <div className="space-y-16">
            {BUSINESS_SERVICES.map((service, idx) => {
              const count = String(idx + 1).padStart(2, '0');
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={service.id}
                  className={`p-8 sm:p-12 rounded-lg border border-brand-charcoal/5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start hover:shadow-lg transition-all duration-300 ${
                    isEven ? 'bg-brand-linen/50' : 'bg-brand-ivory'
                  }`}
                >
                  {/* Number identifier & header block */}
                  <div className="lg:col-span-4 space-y-4">
                    <span className="font-serif text-3xl font-light text-brand-emerald-mid block">
                      {count}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-brand-warmgrey font-semibold block">
                      CONSULTING ARM
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-medium text-brand-charcoal leading-tight">
                      {service.label}
                    </h3>
                  </div>

                  {/* Description & Value-Add Block */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-sm sm:text-base text-brand-warmgrey leading-relaxed font-light">
                      {service.description}
                    </p>

                    {/* How We Add Value container - custom premium styling */}
                    <div className="bg-brand-emerald-deep text-brand-ivory p-6 rounded-md border-l-4 border-brand-emerald-mid space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-brand-linen shrink-0" />
                        <span className="text-[10px] uppercase tracking-[0.2em] text-brand-linen font-semibold">
                          Expected Advisory Impact
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-brand-linen/90 leading-relaxed font-sans font-light">
                        {service.howWeAddValue}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section at bottom */}
      <section className="bg-brand-emerald-deep text-brand-ivory py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-linen font-semibold">
            SECURE STRATEGY AUDIT
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light">
            Inquire about DIFC or ADGM corporate regulatory setups.
          </h2>
          <p className="text-xs sm:text-sm text-brand-linen/80 max-w-lg mx-auto font-light">
            Speak directly with Avegale Stone regarding DFSA compliance expectations.
          </p>
          <div className="pt-4">
            <button
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs uppercase tracking-[0.18em] bg-brand-emerald-mid hover:bg-white hover:text-brand-emerald-deep text-white px-7 py-4 rounded-[4px] font-semibold transition-all duration-300 inline-flex items-center"
            >
              <span>Consult Regulatory Officer</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
