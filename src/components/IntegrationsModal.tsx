import { useState, useEffect } from 'react';
import { Shield, Sparkles, Send, Bell, RefreshCw, Layers, Database, Code, CheckCircle2 } from 'lucide-react';

interface PipelineContact {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  stage: 'New Enquiry' | 'Consultation Booked' | 'Proposal Sent' | 'Client';
  source: string;
  timestamp: string;
}

interface IntegrationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  recentFormSubmissions: any[];
  recentBookings: any[];
}

export default function IntegrationsModal({ isOpen, onClose, recentFormSubmissions, recentBookings }: IntegrationsModalProps) {
  const [pipelineContacts, setPipelineContacts] = useState<PipelineContact[]>([
    {
      id: 'mock-1',
      name: 'Maximilian Sterling',
      email: 'm.sterling@capital-partners.com',
      phone: '+971 50 888 1920',
      service: 'Business Consultancy - DIFC/ADGM License Setup',
      stage: 'New Enquiry',
      source: 'Google Campaign - UAE FinTech',
      timestamp: 'Just now'
    },
    {
      id: 'mock-2',
      name: 'Lady Henrietta Finch',
      email: 'henrietta@finch-holdings.co.uk',
      phone: '+44 20 7946 0958',
      service: 'Mortgage Advisory - High-Value Private Resident',
      stage: 'Consultation Booked',
      source: 'Organic SEO - Dubai Hills Penthouses',
      timestamp: '2 hours ago'
    },
    {
      id: 'mock-3',
      name: 'Kenji Takahashi',
      email: 'kenji@takahashi-wealth.jp',
      phone: '+81 3 5555 0192',
      service: 'Mortgage Advisory - Non-Resident & International Investors',
      stage: 'Proposal Sent',
      source: 'Founder Word-of-Mouth Referral',
      timestamp: 'Yesterday'
    },
    {
      id: 'mock-4',
      name: 'Faisal Al-Mansoori',
      email: 'faisal@mansoori-equity.ae',
      phone: '+971 52 331 4400',
      service: 'Mortgage Advisory - Portfolio Refinance',
      stage: 'Client',
      source: 'Direct Staging Form',
      timestamp: '3 days ago'
    }
  ]);

  // Handle dynamic additions from site interactions
  useEffect(() => {
    if (recentFormSubmissions.length > 0) {
      const latest = recentFormSubmissions[recentFormSubmissions.length - 1];
      const exists = pipelineContacts.some(c => c.email === latest.email);
      if (!exists) {
        const newLead: PipelineContact = {
          id: `form-${Date.now()}`,
          name: latest.name,
          email: latest.email,
          phone: latest.phone,
          service: latest.service,
          stage: 'New Enquiry',
          source: latest.leadSource || 'Organic Website submission',
          timestamp: 'Just now'
        };
        setPipelineContacts(prev => [newLead, ...prev]);
      }
    }
  }, [recentFormSubmissions]);

  useEffect(() => {
    if (recentBookings.length > 0) {
      const latest = recentBookings[recentBookings.length - 1];
      // Check if candidate exists, update stage to booked
      setPipelineContacts(prev => {
        const index = prev.findIndex(c => c.email === latest.email);
        if (index !== -1) {
          const copy = [...prev];
          copy[index] = {
            ...copy[index],
            stage: 'Consultation Booked',
            timestamp: `Booked with ${latest.consultant}`
          };
          return copy;
        } else {
          // If completely new lead from Calendly
          return [{
            id: `book-${Date.now()}`,
            name: latest.name,
            email: latest.email,
            phone: '+971 (0) Mobile Required',
            service: 'Direct Appointment Setup',
            stage: 'Consultation Booked',
            source: `Calendly Widget Slot - ${latest.consultant}`,
            timestamp: 'Just now'
          }, ...prev];
        }
      });
    }
  }, [recentBookings]);

  const handleStageMove = (id: string, nextStage: PipelineContact['stage']) => {
    setPipelineContacts(prev => prev.map(c => c.id === id ? { ...c, stage: nextStage } : c));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-brand-ivory text-brand-charcoal w-full max-w-6xl h-[90vh] md:h-[80vh] flex flex-col rounded-lg border border-brand-charcoal/10 overflow-hidden shadow-2xl">
        
        {/* Header toolbar */}
        <header className="bg-brand-emerald-deep text-brand-ivory p-6 flex justify-between items-center border-b border-brand-emerald-mid/20 shrink-0">
          <div className="flex items-center space-x-3">
            <Layers className="w-5 h-5 text-brand-emerald-mid rotate-12" />
            <div>
              <h2 className="font-serif text-lg tracking-wider uppercase font-medium">Zoho CRM & Funnel Simulation Sandbox</h2>
              <p className="text-[10px] text-brand-linen/75 tracking-wider uppercase mt-1">Live Integration Debugger  •  Lead Funnel Tester</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-xs uppercase tracking-widest text-brand-linen hover:text-white border border-brand-charcoal/20 px-3 py-1.5 rounded transition-colors"
          >
            Exit Sandbox
          </button>
        </header>

        {/* Content Body Grid */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-brand-linen/30">
          
          {/* Top Quick Parameters card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-brand-emerald-deep/5 p-4 rounded border border-brand-emerald-mid/10 flex items-start space-x-3">
              <Database className="w-5 h-5 text-brand-emerald-mid shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">Synced Database</h4>
                <p className="text-xs text-brand-warmgrey mt-1 font-light">
                  Mapped contact parameters, tracked source keys, and Dropdown categories syncing directly into Zoho Contact tables.
                </p>
              </div>
            </div>

            <div className="bg-brand-emerald-deep/5 p-4 rounded border border-brand-emerald-mid/10 flex items-start space-x-3">
              <Bell className="w-5 h-5 text-brand-emerald-mid shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">Immediate Notification Alerts</h4>
                <p className="text-xs text-brand-warmgrey mt-1 font-light">
                  Simulating direct webhook signals and automated administrative emails dispatching to founders Daniel and Avegale.
                </p>
              </div>
            </div>

            <div className="bg-brand-emerald-deep/5 p-4 rounded border border-brand-emerald-mid/10 flex items-start space-x-3">
              <Code className="w-5 h-5 text-brand-emerald-mid shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">Developer Compliance API Mock</h4>
                <p className="text-xs text-brand-warmgrey mt-1 font-light">
                  View how variables translate into the raw payload below, demonstrating absolute compliance with the technical brief.
                </p>
              </div>
            </div>
          </div>

          {/* CRM PIPELINE STRIP: Real interactive stages */}
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-brand-linen p-3 px-4 rounded border border-brand-charcoal/5">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-brand-charcoal">
                Active Client Pipeline - Drag / Click to progress milestone stages
              </span>
              <span className="text-[10px] text-brand-emerald-mid font-semibold italic flex items-center">
                <RefreshCw className="w-3 h-3 mr-1 animate-spin" /> Auto-syncing with site forms
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* STAGE 1: New Enquiry */}
              <div className="bg-brand-ivory p-4 rounded-md border border-brand-charcoal/10 flex flex-col space-y-3 min-h-[220px]">
                <div className="pb-2 border-b border-brand-charcoal/5 flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">New Enquiry</span>
                  <span className="text-[10px] bg-brand-linen px-2 py-0.5 font-bold rounded">
                    {pipelineContacts.filter(c => c.stage === 'New Enquiry').length}
                  </span>
                </div>
                <div className="flex-1 space-y-2.5 overflow-y-auto custom-scrollbar">
                  {pipelineContacts.filter(c => c.stage === 'New Enquiry').map(item => (
                    <div key={item.id} className="p-3 bg-brand-linen/60 rounded border border-brand-charcoal/5 space-y-2 text-xs">
                      <div className="font-serif font-bold text-brand-charcoal">{item.name}</div>
                      <div className="text-[10px] text-brand-warmgrey line-clamp-1">{item.service}</div>
                      <div className="text-[9px] bg-brand-emerald-deep/5 text-brand-emerald-deep px-1.5 py-0.5 rounded inline-block">Ref: {item.source}</div>
                      <button 
                        onClick={() => handleStageMove(item.id, 'Consultation Booked')}
                        className="w-full text-center block text-[9px] uppercase tracking-wider bg-brand-emerald-mid/10 text-brand-emerald-deep hover:bg-brand-emerald-mid hover:text-white py-1 transition-all rounded"
                      >
                        Advance (Booked ➜)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* STAGE 2: Consultation Booked */}
              <div className="bg-brand-ivory p-4 rounded-md border border-brand-charcoal/10 flex flex-col space-y-3 min-h-[220px]">
                <div className="pb-2 border-b border-brand-charcoal/5 flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">Consultation</span>
                  <span className="text-[10px] bg-brand-linen px-2 py-0.5 font-bold rounded">
                    {pipelineContacts.filter(c => c.stage === 'Consultation Booked').length}
                  </span>
                </div>
                <div className="flex-1 space-y-2.5 overflow-y-auto custom-scrollbar">
                  {pipelineContacts.filter(c => c.stage === 'Consultation Booked').map(item => (
                    <div key={item.id} className="p-3 bg-brand-linen/60 rounded border border-brand-charcoal/5 space-y-2 text-xs">
                      <div className="font-serif font-bold text-brand-charcoal">{item.name}</div>
                      <div className="text-[10px] text-brand-warmgrey line-clamp-1">{item.service}</div>
                      <div className="text-[9px] bg-brand-emerald-deep/10 text-brand-emerald-deep px-1.5 py-0.5 rounded block text-center font-semibold italic">{item.timestamp}</div>
                      <button 
                        onClick={() => handleStageMove(item.id, 'Proposal Sent')}
                        className="w-full text-center block text-[9px] uppercase tracking-wider bg-brand-emerald-mid/10 text-brand-emerald-deep hover:bg-brand-emerald-mid hover:text-white py-1 transition-all rounded"
                      >
                        Generate Quote (➜)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* STAGE 3: Proposal Sent */}
              <div className="bg-brand-ivory p-4 rounded-md border border-brand-charcoal/10 flex flex-col space-y-3 min-h-[220px]">
                <div className="pb-2 border-b border-brand-charcoal/5 flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">Proposal Sent</span>
                  <span className="text-[10px] bg-brand-linen px-2 py-0.5 font-bold rounded">
                    {pipelineContacts.filter(c => c.stage === 'Proposal Sent').length}
                  </span>
                </div>
                <div className="flex-1 space-y-2.5 overflow-y-auto custom-scrollbar">
                  {pipelineContacts.filter(c => c.stage === 'Proposal Sent').map(item => (
                    <div key={item.id} className="p-3 bg-brand-linen/60 rounded border border-brand-charcoal/5 space-y-2 text-xs">
                      <div className="font-serif font-bold text-brand-charcoal">{item.name}</div>
                      <div className="text-[10px] text-brand-warmgrey line-clamp-1">{item.service}</div>
                      <div className="text-[9px] bg-amber-500/10 text-amber-800 px-1.5 py-0.5 rounded inline-block">Awaiting Client NDA</div>
                      <button 
                        onClick={() => handleStageMove(item.id, 'Client')}
                        className="w-full text-center block text-[9px] uppercase tracking-wider bg-brand-emerald-mid/10 text-brand-emerald-deep hover:bg-brand-emerald-mid hover:text-white py-1 transition-all rounded"
                      >
                        Close Deal (➜)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* STAGE 4: Client */}
              <div className="bg-brand-ivory p-4 rounded-md border border-brand-charcoal/10 flex flex-col space-y-3 min-h-[220px]">
                <div className="pb-2 border-b border-brand-charcoal/5 flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-charcoal">Onboarded Client</span>
                  <span className="text-[10px] bg-brand-linen px-2 py-0.5 font-bold rounded">
                    {pipelineContacts.filter(c => c.stage === 'Client').length}
                  </span>
                </div>
                <div className="flex-1 space-y-2.5 overflow-y-auto custom-scrollbar">
                  {pipelineContacts.filter(c => c.stage === 'Client').map(item => (
                    <div key={item.id} className="p-3 rounded border border-brand-emerald-mid/30 bg-brand-emerald-deep/5 space-y-2 text-xs">
                      <div className="font-serif font-bold text-brand-emerald-deep flex items-center justify-between">
                        <span>{item.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald-mid shrink-0" />
                      </div>
                      <div className="text-[10px] text-brand-warmgrey line-clamp-1">{item.service}</div>
                      <div className="text-[9px] bg-brand-emerald-deep text-brand-ivory px-2 py-0.5 rounded block text-center uppercase tracking-widest font-semibold">Active Vault Access</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* ACTIVE PARAMETER MAPPERS & API OUTPUT EXCHANGES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Developer Webhook Output debugger */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-charcoal">
                Zoho CRM API JSON Mapping Array (Staged Webhook)
              </span>
              <div className="bg-brand-charcoal text-brand-ivory p-4 rounded-md font-mono text-[11px] leading-relaxed overflow-x-auto min-h-[240px]">
                <div className="text-brand-emerald-mid">// Encoded payload dispatched from form submit-handler</div>
                <div>{`{`}</div>
                <div className="pl-4">
                  <span className="text-amber-400">"api_payload"</span>: {`{`}
                  <div className="pl-4">
                    <span className="text-brand-linen">"zoho_crm_service"</span>: <span className="text-emerald-300">"https://api.zoho.com/crm/v2/contacts"</span>,
                    <br />
                    <span className="text-brand-linen">"mapping_format"</span>: <span className="text-emerald-300">"application/json"</span>,
                    <br />
                    <span className="text-brand-linen">"authenticated_account"</span>: <span className="text-emerald-300">"Oakstone Free-Tier Partner Portal"</span>,
                    <br />
                    <span className="text-brand-linen">"active_leads"</span>: [
                    {pipelineContacts.slice(0, 2).map((lead, lIdx) => (
                      <div key={lead.id} className="pl-4 border-l border-brand-emerald-mid/20 my-1">
                        {`{`}
                        <div className="pl-4">
                          <span className="text-brand-linen">"UBO_Contact_Name"</span>: <span className="text-emerald-300">"{lead.name}"</span>,
                          <br />
                          <span className="text-brand-linen">"Account_Secure_Email"</span>: <span className="text-emerald-300 font-sans">"{lead.email}"</span>,
                          <br />
                          <span className="text-brand-linen">"Lead_Authority_Source"</span>: <span className="text-emerald-300">"{lead.source}"</span>,
                          <br />
                          <span className="text-brand-linen">"Mapped_Corporate_Service"</span>: <span className="text-emerald-300">"{lead.service}"</span>,
                          <br />
                          <span className="text-brand-linen">"Pipeline_Status"</span>: <span className="text-emerald-300 font-bold">"{lead.stage}"</span>
                        </div>
                        {`}`}{lIdx === 0 && ','}
                      </div>
                    ))}
                    ]
                  </div>
                  {`}`}
                </div>
                <div>{`}`}</div>
              </div>
            </div>

            {/* Email Dispatcher Logger & alerts */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-charcoal">
                Simulated Administrative E-Mail Outbox Log
              </span>
              <div className="bg-brand-ivory p-5 rounded-md border border-brand-charcoal/10 space-y-4 text-xs min-h-[240px]">
                <div className="pb-3 border-b border-brand-charcoal/5 flex justify-between items-center text-[10px] text-brand-warmgrey uppercase tracking-widest font-semibold">
                  <span>To: Daniel & Avegale Co-Founders</span>
                  <span className="text-brand-emerald-mid">● Live Dispatcher Online</span>
                </div>

                <div className="space-y-3 overflow-y-auto max-h-[180px] custom-scrollbar pr-2">
                  {recentFormSubmissions.length === 0 && recentBookings.length === 0 ? (
                    <div className="text-center py-8 text-brand-warmgrey italic text-xs font-light">
                      No active submissions yet today. Try submitting the Enquiry Form or booking an appointment in the Contact View to see logs trigger instantly!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recentFormSubmissions.map((sub, sIdx) => (
                        <div key={sIdx} className="p-3 bg-brand-linen/60 rounded border-l-2 border-brand-emerald-deep space-y-1">
                          <div className="flex justify-between font-bold text-brand-charcoal text-[11px]">
                            <span>Subject: [Zoho CRM] New Lead: {sub.name}</span>
                            <span className="text-[10px] text-brand-warmgrey font-light">Just now</span>
                          </div>
                          <p className="text-[10px] text-brand-warmgrey leading-normal">
                            A lead card has been synced for <strong>{sub.name}</strong> ({sub.email}). Mapped to Zoho dropdown key: '<strong>{sub.service}</strong>'. Route status: '<strong>New Enquiry</strong>'. Alert email fired to daniel@oakstone.ae and avegale@oakstone.ae successfully.
                          </p>
                        </div>
                      ))}
                      {recentBookings.map((book, bIdx) => (
                        <div key={bIdx} className="p-3 bg-brand-linen/60 rounded border-l-2 border-brand-emerald-mid space-y-1">
                          <div className="flex justify-between font-bold text-brand-charcoal text-[11px]">
                            <span>Subject: [Calendly] Confirmed Private Booking</span>
                            <span className="text-[10px] text-brand-warmgrey font-light text-right">Just now</span>
                          </div>
                          <p className="text-[10px] text-brand-warmgrey leading-normal">
                            Appointment booked with <strong>{book.consultant}</strong> on <strong>{book.date}</strong> at <strong>{book.time}</strong>. Synced to GCal, alert dispatched to client.
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer info box */}
        <footer className="bg-brand-linen p-4 text-center border-t border-brand-charcoal/10 shrink-0 text-[10px] text-brand-warmgrey font-medium uppercase tracking-widest">
          Created according to Dubai Luxury private advisor requirements  •  Confidential May 2025 version 2.0
        </footer>

      </div>
    </div>
  );
}
