import { useState, useEffect } from 'react';
import { PageId, EnquiryForm } from './types';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import MortgageView from './components/MortgageView';
import ConsultancyView from './components/ConsultancyView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import InsightsView from './components/InsightsView';
import IntegrationsModal from './components/IntegrationsModal';
import { INSIGHTS_ARTICLES } from './data';
import { ShieldCheck, Database, Sparkles, X } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  // States to accumulate live submissions and sync back with the Zoho CRM Sandbox
  const [recentFormSubmissions, setRecentFormSubmissions] = useState<EnquiryForm[]>([]);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);

  // Persistent alerts to invite looking inside the CRM simulator
  const [showSandboxAlert, setShowSandboxAlert] = useState(true);

  // Auto scroll to top upon page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleInquiryFired = (data: EnquiryForm) => {
    setRecentFormSubmissions((prev) => [...prev, data]);
    // Gently prompt to check the live integrations log
    setIsSimulatorOpen(true);
  };

  const handleBookingFired = (slot: { date: string; time: string; consultant: string }) => {
    // Generate a simulated entity
    const mockLead = {
      name: slot.consultant === 'Daniel Oakstone' ? 'Anonymous Private Client' : 'Discerning Institutional Lead',
      email: slot.consultant === 'Daniel Oakstone' ? 'daniel.private@client-vault.com' : 'compliance.private@setup-holding.ae',
      phone: '+971 4 482 9200',
      service: `Consultation Booking: ${slot.consultant}`,
      leadSource: `Calendly Embed Slot - ${slot.consultant}`,
      ...slot
    };
    setRecentBookings((prev) => [...prev, mockLead]);
    setIsSimulatorOpen(true);
  };

  const handleSelectArticle = (id: string) => {
    setSelectedArticleId(id);
    setCurrentPage('insights');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-ivory text-brand-charcoal selection:bg-brand-emerald-mid selection:text-white">
      
      {/* 1. STICKY BRAND NAVIGATION */}
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={(page) => {
          setCurrentPage(page);
          setSelectedArticleId(null); // Reset single article view on direct tab click
        }} 
        onOpenSimulator={() => setIsSimulatorOpen(true)}
      />

      {/* 2. LIVE SANDBOX INTERACTIVE TIP BAR */}
      {showSandboxAlert && (
        <div id="sandbox-alert-bar" className="bg-brand-emerald-mid/10 text-brand-emerald-deep border-b border-brand-emerald-mid/20 py-2.5 px-4 text-xs">
          <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-2">
            <span className="flex items-center space-x-2 font-medium">
              <Sparkles className="w-4 h-4 text-brand-emerald-mid shrink-0" />
              <span>
                <strong>Technical Brief Sandbox:</strong> Submit inquiries or book on the simulated Calendly widget to check real-time pipeline routing to our <strong>Zoho CRM Free Tier</strong> interface!
              </span>
            </span>
            <div className="flex items-center space-x-4 shrink-0">
              <button
                id="alert-open-sandbox"
                onClick={() => setIsSimulatorOpen(true)}
                className="bg-brand-emerald-deep text-brand-ivory text-[10px] uppercase tracking-wider px-3 py-1 font-bold rounded hover:bg-brand-emerald-mid transition-all"
              >
                Inspect Zoho crm Pipeline
              </button>
              <button 
                onClick={() => setShowSandboxAlert(false)} 
                className="text-brand-warmgrey hover:text-brand-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. DYNAMIC PAGES ROUTING */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView 
            setCurrentPage={setCurrentPage} 
            onSelectArticle={handleSelectArticle}
          />
        )}
        
        {currentPage === 'mortgage' && (
          <MortgageView 
            setCurrentPage={setCurrentPage}
          />
        )}
        
        {currentPage === 'consultancy' && (
          <ConsultancyView 
            setCurrentPage={setCurrentPage}
          />
        )}
        
        {currentPage === 'about' && (
          <AboutView 
            setCurrentPage={setCurrentPage}
          />
        )}
        
        {currentPage === 'insights' && (
          <InsightsView 
            selectedArticleId={selectedArticleId}
            setSelectedArticleId={setSelectedArticleId}
            setCurrentPage={setCurrentPage}
          />
        )}
        
        {currentPage === 'contact' && (
          <ContactView 
            onFormSubmit={handleInquiryFired}
            onBookingSubmit={handleBookingFired}
          />
        )}
      </main>

      {/* 4. BRAND FOOTER */}
      <Footer 
        setCurrentPage={(page) => {
          setCurrentPage(page);
          setSelectedArticleId(null);
        }} 
        onOpenSimulator={() => setIsSimulatorOpen(true)}
      />

      {/* 5. ZOHO CRM PIPELINE FLOATING BUTTON */}
      <button
        id="floating-pipeline-hub"
        onClick={() => setIsSimulatorOpen(true)}
        className="fixed bottom-6 right-6 z-30 bg-brand-emerald-deep text-brand-ivory hover:bg-brand-emerald-mid shadow-2xl p-4 rounded-full border border-brand-emerald-mid/30 transition-all flex items-center space-x-2 font-medium group hover:scale-105"
      >
        <Database className="w-5 h-5 shrink-0" />
        <span className="text-xs uppercase tracking-wider max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-300 font-bold whitespace-nowrap">
          Staged CRM Sandbox
        </span>
      </button>

      {/* 6. SYSTEM INTEGRATIONS SIMULATOR MODAL */}
      <IntegrationsModal 
        isOpen={isSimulatorOpen} 
        onClose={() => setIsSimulatorOpen(false)}
        recentFormSubmissions={recentFormSubmissions}
        recentBookings={recentBookings}
      />

    </div>
  );
}
