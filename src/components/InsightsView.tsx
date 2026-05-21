import { useState } from 'react';
import { PageId, Article } from '../types';
import { INSIGHTS_ARTICLES } from '../data';
import { BookOpen, Clock, Calendar, ArrowLeft, Share2, Linkedin, MessageSquare, ExternalLink, ShieldCheck } from 'lucide-react';

interface InsightsViewProps {
  selectedArticleId: string | null;
  setSelectedArticleId: (id: string | null) => void;
  setCurrentPage: (page: PageId) => void;
}

export default function InsightsView({ selectedArticleId, setSelectedArticleId, setCurrentPage }: InsightsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Mortgage Advisory', 'Business Regulations', 'Commercial Debt', 'FinTech Startup'];

  const filteredArticles = selectedCategory === 'All'
    ? INSIGHTS_ARTICLES
    : INSIGHTS_ARTICLES.filter(a => a.category === selectedCategory || (selectedCategory === 'Business Regulations' && a.category === 'Business Regulations'));

  const currentArticle = INSIGHTS_ARTICLES.find(a => a.id === selectedArticleId);

  const handleShare = (platform: 'linkedin' | 'whatsapp', title: string) => {
    const text = encodeURIComponent(`Read Oakstone Consultancy Insight: "${title}"`);
    const url = encodeURIComponent(window.location.href);
    if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer');
    } else {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, '_blank', 'noopener,noreferrer');
    }
  };

  if (currentArticle) {
    // ---------------------------------------------
    // TEMPLATE VIEW: Individual CMS Article Details
    // ---------------------------------------------
    return (
      <div className="bg-brand-ivory text-brand-charcoal min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <button
            id="back-to-insights-btn"
            onClick={() => setSelectedArticleId(null)}
            className="group flex items-center text-xs uppercase tracking-[0.15em] text-brand-emerald-deep font-semibold hover:text-brand-emerald-mid mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Corporate CMS Directory
          </button>

          {/* Article Header */}
          <header className="space-y-6">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="bg-brand-emerald-deep text-brand-ivory text-[9px] uppercase tracking-[0.25em] px-3 py-1 rounded-[2px] font-semibold">
                {currentArticle.category}
              </span>
              <div className="flex items-center text-xs text-brand-warmgrey space-x-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>{currentArticle.date}</span>
                <span>•</span>
                <Clock className="w-3.5 h-3.5" />
                <span>{currentArticle.readTime}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-brand-charcoal text-balance leading-tight">
              {currentArticle.title}
            </h1>

            <p className="text-sm sm:text-base text-brand-warmgrey leading-relaxed italic max-w-2xl font-sans font-light">
              "{currentArticle.excerpt}"
            </p>
          </header>

          {/* Feature Image */}
          <div className="my-10 h-[300px] sm:h-[400px] w-full rounded-[4px] overflow-hidden bg-brand-linen border border-brand-charcoal/5">
            <img
              src={currentArticle.imageUrl}
              alt={currentArticle.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Two Column Layout: Main content left, actions right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Article Contents */}
            <article className="lg:col-span-8 space-y-6 text-sm sm:text-base text-brand-warmgrey leading-relaxed font-light text-justify">
              {currentArticle.content.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}

              <div className="pt-8 border-t border-brand-charcoal/10 space-y-4">
                <div className="flex items-center space-x-3 text-brand-charcoal">
                  <ShieldCheck className="w-5 h-5 text-brand-emerald-mid" />
                  <span className="text-xs uppercase tracking-[0.15em] font-semibold">
                    Approved by Corporate Compliance
                  </span>
                </div>
                <p className="text-xs text-brand-warmgrey/80 leading-relaxed font-light">
                  Oakstone Advisory Notes are designed to summarize regulatory configurations in the GCC region. Specific actions require professional consultation under standard bilateral NDA terms.
                </p>
              </div>
            </article>

            {/* Sticky Actions Rail */}
            <aside className="lg:col-span-4 bg-brand-linen p-6 rounded-lg border border-brand-charcoal/5 space-y-6 lg:sticky lg:top-28">
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-brand-charcoal">
                  Share Report
                </h4>
                <p className="text-[11px] text-brand-warmgrey leading-tight font-light">
                  Distribute this private insight to partners or external legal compliance teams.
                </p>
              </div>

              {/* Social share icons requested in brief page 6 */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  id="share-linkedin-btn"
                  onClick={() => handleShare('linkedin', currentArticle.title)}
                  className="flex items-center justify-center space-x-2 p-2.5 bg-brand-emerald-deep text-brand-ivory text-xs uppercase tracking-wider rounded-[4px] hover:bg-brand-emerald-mid transition-all font-medium"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </button>
                <button
                  id="share-whatsapp-btn"
                  onClick={() => handleShare('whatsapp', currentArticle.title)}
                  className="flex items-center justify-center space-x-2 p-2.5 border border-brand-emerald-mid text-brand-emerald-deep text-xs uppercase tracking-wider rounded-[4px] hover:bg-brand-emerald-mid hover:text-white transition-all font-medium"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>

              <div className="h-px bg-brand-charcoal/10" />

              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-brand-charcoal">
                  Explore Parameters
                </h4>
                <button
                  onClick={() => {
                    setCurrentPage('contact');
                    setSelectedArticleId(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full text-center block bg-brand-emerald-mid hover:bg-brand-emerald-deep text-brand-ivory text-xs uppercase tracking-widest py-3 rounded-[4px] font-semibold transition-all"
                >
                  Book Priority Briefing
                </button>
              </div>
            </aside>

          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------
  // CMS DIRECTORY GRID VIEW: Listing layout
  // ----------------------------------------
  return (
    <div className="bg-brand-ivory text-brand-charcoal min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Head */}
        <div className="max-w-2xl space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
            OAKSTONE CMS MATRIX
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light text-brand-charcoal leading-tight">
            Stored <span className="italic text-brand-emerald-deep">Insights</span> & Circulars
          </h1>
          <p className="text-sm sm:text-base text-brand-warmgrey leading-relaxed font-light">
            An active repository of technical bulletins outlining DFSA circular amendments, Dubai mortgage rates, family trust setups, and commercial real estate refinancing protocols.
          </p>
        </div>

        {/* Category Filters row - representing professional CMS design */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-brand-charcoal/10">
          {categories.map((cat) => (
            <button
              id={`category-filter-${cat.replace(' ', '-')}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs uppercase tracking-wider px-4 py-2 rounded-[4px] font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-emerald-deep text-white font-semibold shadow'
                  : 'text-brand-warmgrey hover:bg-brand-linen'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Directory Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {filteredArticles.map((article) => (
            <div
              id={`article-card-${article.id}`}
              key={article.id}
              onClick={() => setSelectedArticleId(article.id)}
              className="group bg-brand-linen/40 border border-brand-charcoal/5 rounded-[4px] overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              {/* Photo section */}
              <div className="md:w-2/5 h-48 md:h-auto overflow-hidden bg-brand-linen relative shrink-0">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-brand-emerald-deep text-brand-ivory text-[8px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-[2px] font-semibold">
                  {article.category}
                </div>
              </div>

              {/* Text metadata block */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center text-[10px] text-brand-warmgrey space-x-2">
                    <Calendar className="w-3" />
                    <span>{article.date}</span>
                    <span>•</span>
                    <Clock className="w-3" />
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif font-regular text-lg sm:text-xl text-brand-charcoal group-hover:text-brand-emerald-deep transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-brand-warmgrey line-clamp-2 leading-relaxed font-light">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-xs uppercase tracking-widest font-semibold text-brand-emerald-deep group-hover:text-brand-emerald-mid flex items-center">
                    <span>Read Advisory Bullet</span>
                    <ExternalLink className="w-3 h-3 ml-1.5 shrink-0" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
