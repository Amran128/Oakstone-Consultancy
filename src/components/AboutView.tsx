import { PageId } from '../types';
import { FOUNDERS, PHILOSOPHY, VALUES } from '../data';
import { Mail, Linkedin, AlignCenter, ArrowRight } from 'lucide-react';

interface AboutViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function AboutView({ setCurrentPage }: AboutViewProps) {
  return (
    <div className="bg-brand-ivory text-brand-charcoal min-h-screen">
      
      {/* 1. HERO SECTION: Page heading, eyebrow label with deep emerald theme alternate */}
      <section className="relative bg-brand-emerald-deep text-brand-ivory py-24 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600"
            alt="DIFC Gateway Buildings"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 premium-gradient-overlay" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-linen font-semibold bg-brand-emerald-mid/30 px-3 py-1 rounded-[4px] inline-block">
            WHO WE ARE / FOUNDERS
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-white leading-tight">
            Elite Structuring <br />
            Built On <span className="italic text-brand-linen">Discretion</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-brand-linen/90 max-w-2xl font-light leading-relaxed text-pretty font-sans">
            A tight-knit, two-person founding team operating at the boutique end of the UAE financial market. Our clients expect absolute alignment, deep localized knowledge, and a premium experience.
          </p>
        </div>
      </section>

      {/* 2. PHILOSOPHY SECTION with body copy & quote */}
      <section className="py-24 bg-brand-ivory border-b border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
                OUR METHODOLOGY
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-brand-charcoal leading-tight">
                Defending Private Client Interests Since 2011
              </h2>
              <p className="text-sm text-brand-warmgrey leading-relaxed font-light">
                Oakstone Consultancy was established following years inside regional private banking. We noticed that high-net-worth clients were frequently assigned to junior bankers, resulting in transactional delays, poor execution rates, and broken communications.
              </p>
              <div className="p-6 bg-brand-linen border-l-2 border-brand-emerald-deep italic text-brand-charcoal font-serif text-sm">
                "{PHILOSOPHY.quote}"
              </div>
            </div>

            {/* Philosophy principles cards */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {PHILOSOPHY.principles.map((p, idx) => (
                  <div key={idx} className="p-6 bg-brand-linen/60 rounded-[4px] border border-brand-charcoal/5 space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-brand-emerald-mid font-semibold">
                      PRINCIPLE {idx + 1}
                    </span>
                    <h4 className="font-serif font-medium text-base text-brand-charcoal">{p.title}</h4>
                    <p className="text-xs text-brand-warmgrey leading-relaxed font-light">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUES STRIP: 4 columns in modern bento grid representation */}
      <section className="py-20 bg-brand-linen border-b border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-md mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-emerald-mid font-semibold block">
              OPERATING STATUTES
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-light text-brand-charcoal">
              What Defines An Oakstone Client Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((val, idx) => (
              <div key={idx} className="bg-brand-ivory p-6 rounded-[4px] border border-brand-charcoal/5 hover:translate-y-[-2px] transition-transform duration-300 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="font-serif text-xl font-light text-brand-emerald-mid block">
                    0{idx + 1}
                  </span>
                  <h4 className="font-serif font-medium text-base text-brand-charcoal">
                    {val.title}
                  </h4>
                  <p className="text-xs text-brand-warmgrey leading-relaxed font-light">
                    {val.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION: Two Founder Cards (photos, name, title, email, LinkedIn, bio) */}
      <section className="py-24 bg-brand-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
              PARTNERSHIP BOARD
            </span>
            <h2 className="text-3xl font-serif font-light text-brand-charcoal">
              Confer With Our Founding Team
            </h2>
            <p className="text-xs text-brand-warmgrey leading-relaxed font-light">
              We maintain direct personal accountability over every file setup. Speak with the relevant partner below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {FOUNDERS.map((founder, idx) => (
              <div 
                key={idx}
                className="bg-brand-linen/40 border border-brand-charcoal/5 rounded-[4px] p-6 sm:p-8 flex flex-col md:flex-row gap-8 hover:shadow-xl transition-all duration-300"
              >
                {/* Photo & social anchors */}
                <div className="md:w-1/3 space-y-4 shrink-0">
                  <div className="h-60 w-full rounded-[4px] overflow-hidden bg-brand-linen border border-brand-charcoal/5">
                    <img 
                      src={founder.photoUrl} 
                      alt={founder.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-2">
                    <a 
                      href={`mailto:${founder.email}`}
                      className="flex items-center text-xs text-brand-emerald-deep hover:text-brand-emerald-mid transition-colors font-medium break-all"
                    >
                      <Mail className="w-3.5 h-3.5 mr-2 shrink-0" />
                      <span>{founder.email}</span>
                    </a>
                    <a 
                      href={founder.linkedIn}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noreferrer"
                      className="flex items-center text-xs text-brand-emerald-deep hover:text-brand-emerald-mid transition-colors font-medium"
                    >
                      <Linkedin className="w-3.5 h-3.5 mr-2 shrink-0 text-brand-emerald-mid" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                </div>

                {/* Body biography */}
                <div className="space-y-4 flex-1">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-medium text-brand-charcoal">
                      {founder.name}
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-brand-emerald-mid font-semibold mt-1">
                      {founder.title}
                    </p>
                  </div>
                  
                  <blockquote className="border-l border-brand-emerald-mid pl-3 text-xs italic text-brand-charcoal/95 font-serif py-1 font-light">
                    "{founder.quote}"
                  </blockquote>

                  <p className="text-xs text-brand-warmgrey leading-relaxed font-light text-justify">
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION at bottom */}
      <section className="bg-brand-emerald-deep text-brand-ivory py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-linen font-semibold">
            SECURE DIRECT TELEPHONE CHANNEL
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light">
            Discuss your capital requirements with Daniel or Avegale.
          </h2>
          <p className="text-xs sm:text-sm text-brand-linen/80 max-w-lg mx-auto font-light">
            Confidentiality forms are immediately supplied prior to review.
          </p>
          <div className="pt-4">
            <button
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs uppercase tracking-[0.18em] bg-brand-emerald-mid hover:bg-white hover:text-brand-emerald-deep text-white px-7 py-4 rounded-[4px] font-semibold transition-all duration-300 inline-flex items-center"
            >
              <span>Arrange Booking</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
