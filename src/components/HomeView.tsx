import { PageId } from '../types';
import { STATS, INSIGHTS_ARTICLES, PHILOSOPHY } from '../data';
import { ArrowRight, BadgeCheck, PhoneCall, Sparkles, BookOpen, Clock, ChevronRight } from 'lucide-react';

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
  onSelectArticle: (id: string) => void;
}

export default function HomeView({ setCurrentPage, onSelectArticle }: HomeViewProps) {
  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION: Emerald bg with photograph fading left-to-right */}
      <section className="relative bg-brand-emerald-deep text-brand-ivory min-h-[640px] flex items-center pt-24 pb-28">
        {/* Background photo behind gradient */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1600" 
            alt="Dubai Skyline Premium Financial District"
            referrerPolicy="no-referrer"
            className="absolute right-0 top-0 h-full w-full md:w-3/5 object-cover object-center opacity-40 md:opacity-60 transition-transform duration-1000 select-none pointer-events-none"
          />
          {/* Fading left-to-right gradient overlay as specified in Q4 and guidelines */}
          <div className="absolute inset-0 premium-gradient-overlay" />
        </div>

        {/* Hero Content Grid */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="max-w-2xl lg:max-w-2xl space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.22em] text-brand-linen font-semibold bg-brand-emerald-mid/30 px-3.5 py-1.5 rounded-[4px] border border-brand-emerald-mid/10 inline-block font-sans">
                DUBAI, UAE  •  PRIVATE WEALTH ADVISORY
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light leading-[1.1] tracking-tight text-white mt-1">
                Bespoke <span className="italic">Financing</span> & Financial Services Strategy
              </h1>
            </div>

            <p className="text-base sm:text-lg text-brand-linen/90 leading-relaxed font-sans font-light max-w-xl text-pretty">
              Boutique private-client consultancy specializing in bespoke mortgage and structured financing solutions for discerning property investors in Dubai, alongside regulatory setups for elite financial institutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-arrange-cta"
                onClick={() => {
                  setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs uppercase tracking-[0.18em] bg-brand-emerald-mid text-white hover:bg-white hover:text-brand-emerald-deep font-semibold px-7 py-4 rounded-[4px] transition-all duration-300 text-center shadow-md hover:translate-y-[-1px]"
              >
                Arrange Consultation
              </button>
              <button
                id="hero-view-services-cta"
                onClick={() => {
                  setCurrentPage('mortgage');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs uppercase tracking-[0.18em] border border-brand-linen/45 text-white hover:bg-brand-linen hover:text-brand-emerald-deep font-semibold px-7 py-4 rounded-[4px] transition-all duration-300 text-center"
              >
                Explore Advisory Profiles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP: Linen Background, 4 figures with labels */}
      <section className="bg-brand-linen border-y border-brand-charcoal/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {STATS.map((stat, idx) => (
              <div key={idx} className="text-center md:text-left space-y-1 group">
                <span className="block text-3xl sm:text-4xl font-serif font-regular text-brand-emerald-deep tracking-tight group-hover:scale-105 transition-transform duration-200">
                  {stat.figure}
                </span>
                <span className="block text-[10px] sm:text-xs uppercase tracking-[0.15em] text-brand-warmgrey font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE & HOW WE OPERATE: Two clean content blocks, alternating background style */}
      <section className="bg-brand-ivory py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Who We Are */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 max-w-sm">
              <span className="text-[11px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block mb-4">
                SECTION 01 / BACKGROUND
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-brand-charcoal text-pretty leading-tight">
                Operating at the boutique end of private finance.
              </h2>
            </div>
            <div className="lg:col-span-8 text-brand-warmgrey space-y-6 text-sm leading-relaxed font-light">
              <p>
                Founded by veteran Dubai advisors Daniel Oakstone and Avegale Stone, Oakstone Consultancy is constructed specifically to serve ultra-high-net-worth (UHNW) investors, family office custodians, as well as foreign finance providers seeking operational presence in the Middle East.
              </p>
              <p className="font-medium text-brand-charcoal">
                We deliberately maintain a dual-division service portfolio. By connecting institutional business setups with structured personal mortgage channels, we support the capital lifecycle starting at license setup all the way to key premium residential property acquisitions.
              </p>
            </div>
          </div>

          <div className="h-px bg-brand-charcoal/10" />

          {/* How We Operate */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 max-w-sm lg:order-last">
              <span className="text-[11px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block mb-4">
                SECTION 02 / PHILOSOPHY
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-brand-charcoal text-pretty leading-tight">
                Our approach to modern wealth architecture.
              </h2>
            </div>
            <div className="lg:col-span-8 text-brand-warmgrey space-y-6 text-sm leading-relaxed font-light">
              <p>
                We do not employ generic sales funnels or third-party telemarketing. Our practice survives based on discretion, high execution precision, and trusted word-of-mouth client referrals in the VIP networks.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-brand-charcoal">
                <div className="space-y-2 border-l-2 border-brand-emerald-mid pl-4">
                  <h4 className="font-serif font-medium text-sm tracking-wider uppercase">Discretion-First</h4>
                  <p className="text-xs text-brand-warmgrey font-light">Our clients expect unpublicised solutions. We shield identity, assets, and deal timelines under airtight regulatory protections.</p>
                </div>
                <div className="space-y-2 border-l-2 border-brand-emerald-mid pl-4">
                  <h4 className="font-serif font-medium text-sm tracking-wider uppercase">Direct Integration</h4>
                  <p className="text-xs text-brand-warmgrey font-light">We place clients in direct, un-intermediated contact with premium decision-makers in regional underwriting and risk management committees.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. SERVICES OVERVIEW: Deep Emerald Alternate Section */}
      <section className="bg-brand-emerald-deep text-brand-ivory py-24 border-t border-brand-emerald-mid/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-linen font-semibold block mb-4">
                CORE DIVISIONS
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-white leading-tight">
                Specialist Portfolios Built on Dubai Expertise
              </h2>
            </div>
            <button 
              id="goto-contact-bt"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group text-xs uppercase tracking-[0.18em] border border-brand-emerald-mid text-brand-linen hover:bg-brand-emerald-mid hover:text-white px-5 py-3 rounded-[4px] font-medium transition-all"
            >
              Consult On Scope <ArrowRight className="inline-block w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Division A Card */}
            <div className="bg-black/20 p-8 sm:p-10 rounded-md border border-brand-emerald-mid/20 hover:border-brand-emerald-mid/60 transition-all duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-emerald-mid font-semibold block">
                  DIVISION 01
                </span>
                <h3 className="text-2xl font-serif font-regular text-white">Mortgage & Financing Advisory</h3>
                <p className="text-xs sm:text-sm text-brand-linen/80 leading-relaxed font-light">
                  Bespoke mortgage arrangements and complex asset leverage setups targeting Dubai residential portfolio growth. We interface with the top tiers of regional private lenders to yield preferential margins on luxury villas.
                </p>
                <div className="space-y-2 pt-2 text-xs text-brand-linen/90 font-light">
                  <div className="flex items-center space-x-2">
                    <BadgeCheck className="w-4 h-4 text-brand-emerald-mid shrink-0" />
                    <span>Resident & Non-Resident UHNW Investors</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BadgeCheck className="w-4 h-4 text-brand-emerald-mid shrink-0" />
                    <span>Commercial Property Refinances</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BadgeCheck className="w-4 h-4 text-brand-emerald-mid shrink-0" />
                    <span>Off-Plan Structuring Support</span>
                  </div>
                </div>
              </div>
              <button 
                id="division-a-explore"
                onClick={() => {
                  setCurrentPage('mortgage');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs uppercase tracking-[0.15em] text-brand-linen hover:text-white flex items-center pt-4 group border-t border-brand-emerald-mid/10"
              >
                <span>Review Mortgage Matrix</span>
                <ChevronRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1 text-brand-emerald-mid" />
              </button>
            </div>

            {/* Division B Card */}
            <div className="bg-black/20 p-8 sm:p-10 rounded-md border border-brand-emerald-mid/20 hover:border-brand-emerald-mid/60 transition-all duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-emerald-mid font-semibold block">
                  DIVISION 02
                </span>
                <h3 className="text-2xl font-serif font-regular text-white">Financial Services Management</h3>
                <p className="text-xs sm:text-sm text-brand-linen/80 leading-relaxed font-light">
                  Specialist, compliance-led management consultancy servicing regional wealth offices, asset managers, and FinTech brokers seeking DIFC or ADGM license setup and operational system optimization.
                </p>
                <div className="space-y-2 pt-2 text-xs text-brand-linen/90 font-light">
                  <div className="flex items-center space-x-2">
                    <BadgeCheck className="w-4 h-4 text-brand-emerald-mid shrink-0" />
                    <span>DIFC, DFSA, & ADGM Licensing Setup</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BadgeCheck className="w-4 h-4 text-brand-emerald-mid shrink-0" />
                    <span>Fractional compliance & MLRO Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BadgeCheck className="w-4 h-4 text-brand-emerald-mid shrink-0" />
                    <span>Operational Stack Audits</span>
                  </div>
                </div>
              </div>
              <button 
                id="division-b-explore"
                onClick={() => {
                  setCurrentPage('consultancy');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs uppercase tracking-[0.15em] text-brand-linen hover:text-white flex items-center pt-4 group border-t border-brand-emerald-mid/10"
              >
                <span>Review Business Models</span>
                <ChevronRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1 text-brand-emerald-mid" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PULL QUOTE SECTION: Ivory background with elegant serif italic display */}
      <section className="bg-brand-ivory py-24 border-b border-brand-charcoal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
            STATEMENT OF ALIGNMENT
          </span>
          <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-brand-charcoal leading-relaxed font-light text-pretty">
             "{PHILOSOPHY.quote}"
          </p>
          <div className="flex justify-center items-center space-x-3 pt-4">
            <span className="w-10 h-px bg-brand-emerald-mid/40" />
            <span className="text-xs uppercase tracking-[0.15em] font-semibold text-brand-charcoal">
              The Founding Partners, Oakstone
            </span>
            <span className="w-10 h-px bg-brand-emerald-mid/40" />
          </div>
        </div>
      </section>

      {/* 6. INSIGHTS PREVIEW: Linen Background, 4 article cards (CMS-connected) */}
      <section className="bg-brand-linen py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block mb-3">
                KNOWLEDGE MATRIX
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-brand-charcoal leading-tight">
                Dispatches from the Dubai Financial Sector
              </h2>
            </div>
            <button
              id="goto-insights-cms"
              onClick={() => {
                setCurrentPage('insights');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs uppercase tracking-[0.18em] text-brand-emerald-deep hover:text-brand-emerald-mid transition-colors font-semibold flex items-center"
            >
              <span>View All Stored Insights</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSIGHTS_ARTICLES.slice(0, 4).map((article) => (
              <div 
                key={article.id} 
                onClick={() => onSelectArticle(article.id)}
                className="bg-brand-ivory border border-brand-charcoal/5 rounded-[4px] overflow-hidden hover:shadow-xl hover:border-brand-emerald-mid/30 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative h-44 w-full bg-brand-linen overflow-hidden">
                    <img 
                      src={article.imageUrl} 
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-brand-emerald-deep text-brand-ivory text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-[2px]">
                      {article.category}
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center text-[10px] text-brand-warmgrey space-x-3">
                      <span className="font-semibold">{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif font-medium text-base text-brand-charcoal line-clamp-2 hover:text-brand-emerald-mid transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-brand-warmgrey line-clamp-3 leading-relaxed font-light">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-brand-emerald-mid flex items-center group-hover:underline">
                    Read Report <ChevronRight className="w-3 w-3 ml-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONSULTATION CTA SECTION: Premium Deep Emerald Background */}
      <section className="bg-brand-emerald-deep text-brand-ivory py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-linen font-semibold">
            ENGAGEMENT OUTLINE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light leading-snug">
            Ready to structure your Middle East <span className="italic">finance strategy</span>?
          </h2>
          <p className="text-sm sm:text-base text-brand-linen/80 max-w-xl mx-auto font-light leading-relaxed">
            Get direct underwriting rate estimates, configure complex regulatory compliance audits, or submit licensing proposals to the DIFC directly inside our client sandbox.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              id="cta-bottom"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto text-xs uppercase tracking-[0.18em] bg-brand-emerald-mid text-white hover:bg-white hover:text-brand-emerald-deep font-semibold px-8 py-4.5 rounded-[4px] transition-all duration-300"
            >
              Secure Calendar Booking
            </button>
            <button
              id="cta-bottom-about"
              onClick={() => {
                setCurrentPage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto text-xs uppercase tracking-[0.18em] border border-brand-linen/30 text-brand-linen hover:text-white px-8 py-4.5 rounded-[4px] transition-all duration-300"
            >
              Meet Our Consultants
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
