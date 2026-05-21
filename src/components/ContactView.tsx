import { useState, FormEvent } from 'react';
import { PageId, EnquiryForm } from '../types';
import { Calendar as LucideCalendar, Clock, User, CheckCircle2, Star, Mail, Phone, MapPin, Building, ShieldCheck } from 'lucide-react';

interface ContactViewProps {
  onFormSubmit: (data: EnquiryForm) => void;
  onBookingSubmit: (slot: { date: string; time: string; consultant: string }) => void;
}

export default function ContactView({ onFormSubmit, onBookingSubmit }: ContactViewProps) {
  // General Inquiry State
  const [formData, setFormData] = useState<EnquiryForm>({
    name: '',
    email: '',
    phone: '',
    service: 'Mortgage Advisory - High-Value Private Resident',
    message: '',
    agreeToPrivacy: false,
    leadSource: 'Contact Staging Form',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Calendly Mock Setup
  const [selectedConsultant, setSelectedConsultant] = useState('Daniel Oakstone');
  const [selectedDate, setSelectedDate] = useState('2026-05-22');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const availableDates = [
    { value: '2026-05-22', label: 'Friday, May 22, 2026' },
    { value: '2026-05-25', label: 'Monday, May 25, 2026' },
    { value: '2026-05-26', label: 'Tuesday, May 26, 2026' },
    { value: '2026-05-27', label: 'Wednesday, May 27, 2026' },
  ];

  const timeslots = ['09:00 GST', '10:30 GST', '13:00 GST', '14:30 GST', '16:00 GST'];

  const services = [
    'Mortgage Advisory - High-Value Private Resident',
    'Mortgage Advisory - Non-Resident & International Investors',
    'Mortgage Advisory - Portfolio Refinance',
    'Mortgage Advisory - Commercial Structured Debt',
    'Business Consultancy - DIFC/ADGM License Setup',
    'Business Consultancy - Fractional Compliance MLRO Support',
    'Business Consultancy - Operational Core Integration',
  ];

  // Submission handler for General Enquiry (Maps to Zoho CRM)
  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.agreeToPrivacy) {
      alert('Please agree to the privacy and data handling notice.');
      return;
    }
    onFormSubmit(formData);
    setFormSubmitted(true);
  };

  // Submission handler for Scheduler (Maps to Calendly & Zoho)
  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedTime || !bookingName || !bookingEmail) {
      alert('Please select a time slot and fill in your name and email.');
      return;
    }
    onBookingSubmit({
      date: selectedDate,
      time: selectedTime,
      consultant: selectedConsultant
    });
    setBookingSuccess(true);
  };

  const resetInquiry = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Mortgage Advisory - High-Value Private Resident',
      message: '',
      agreeToPrivacy: false,
      leadSource: 'Contact Staging Form',
    });
    setFormSubmitted(false);
  };

  const resetBooking = () => {
    setSelectedTime('');
    setBookingName('');
    setBookingEmail('');
    setBookingSuccess(false);
  };

  return (
    <div className="bg-brand-ivory text-brand-charcoal min-h-screen">
      
      {/* Hero Section: On Emerald background as requested by Page 3 */}
      <section className="bg-brand-emerald-deep text-brand-ivory py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-linen font-semibold bg-brand-emerald-mid/20 px-3 py-1 rounded inline-block">
            STAGED CONTACT GATEWAY
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-light text-white leading-tight">
            Initiate Secure <span className="italic">Onboarding</span>
          </h1>
          <p className="text-xs sm:text-sm text-brand-linen/90 max-w-xl font-light">
            Bespoke financial strategy requires direct client-partner contact. Use the secure form or our real-time Calendly scheduler below to reserve an authorized briefing slot.
          </p>
        </div>
      </section>

      {/* Main Split Layout Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Layout (Contact Details & Corporate Info) */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
                COORDINATION CHANNELS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-brand-charcoal leading-tight">
                Private Advisory Headquarters
              </h2>
              <p className="text-xs text-brand-warmgrey leading-relaxed font-light">
                Our main offices are located inside the Dubai International Financial Centre (DIFC) to maintain immediate proximity to regulatory entities and Tier 1 lending headquarters.
              </p>
            </div>

            {/* Core Info list */}
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-[4px] bg-brand-linen border border-brand-charcoal/5 flex items-center justify-center text-brand-emerald-deep shrink-0 mr-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                    DIFC Registry Address
                  </h4>
                  <p className="text-xs text-brand-warmgrey leading-relaxed mt-1 font-light">
                    The Gate Precinct, Building 3, Level 5, Dubai International Financial Centre, Dubai, UAE
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-[4px] bg-brand-linen border border-brand-charcoal/5 flex items-center justify-center text-brand-emerald-deep shrink-0 mr-4">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                    Administrative Switched Line
                  </h4>
                  <p className="text-xs text-brand-warmgrey mt-1 font-light">
                    +971 (0) 4 482 9200
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-[4px] bg-brand-linen border border-brand-charcoal/5 flex items-center justify-center text-brand-emerald-deep shrink-0 mr-4">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                    Secure Client Inbox
                  </h4>
                  <p className="text-xs text-brand-warmgrey mt-1 font-light">
                    contact@oakstone.ae (Daniel)  •  avegale@oakstone.ae (Compliance)
                  </p>
                </div>
              </div>
            </div>

            {/* Sandbox Notice Banner */}
            <div className="bg-brand-linen/60 p-6 rounded-[4px] border border-brand-charcoal/5 space-y-3">
              <div className="flex items-center space-x-2 text-brand-charcoal">
                <ShieldCheck className="w-5 h-5 text-brand-emerald-mid shrink-0" />
                <span className="text-[10px] uppercase tracking-[0.16em] font-semibold">
                  Zero cost setup & Integration simulation
                </span>
              </div>
              <p className="text-[11px] text-brand-warmgrey leading-normal font-light">
                This form simulates our live <strong>Zoho CRM pipeline link</strong>. Submitting a general enquiry triggers instant contact population, maps options, and routes pipeline states: <strong>New Enquiry ➜ Proposal Sent</strong> automatically.
              </p>
            </div>
          </div>

          {/* Right Layout (CRM-Connected enquiry Form) */}
          <div className="lg:col-span-7 bg-brand-linen/40 p-8 sm:p-10 rounded-lg border border-brand-charcoal/5">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-brand-emerald-deep text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-brand-charcoal">Enquiry Handled Successfully</h3>
                  <p className="text-xs text-brand-warmgrey max-w-sm mx-auto font-light">
                    A secure lead card has been formatted and transferred to Oakstone’s <strong>Zoho CRM</strong> free tier. A confirmation email has been dispatched to <strong>daniel@oakstone.ae</strong>.
                  </p>
                </div>
                <div className="pt-4 flex justify-center space-y-2 flex-col max-w-xs mx-auto">
                  <button
                    onClick={resetInquiry}
                    className="text-xs uppercase tracking-wider bg-brand-emerald-mid text-white py-3 rounded-[4px] font-semibold hover:bg-brand-emerald-deep transition-all"
                  >
                    Submit Secondary File
                  </button>
                  <p className="text-[10px] text-brand-warmgrey/70">
                    Lead parameter tracking completed. Source: "Contact Staging Form"
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-medium text-brand-charcoal">
                    Private Client Questionnaire
                  </h3>
                  <p className="text-xs text-brand-warmgrey font-light">
                    Please provide capital coordinates to configure the risk audit successfully.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-[0.15em] text-brand-charcoal font-semibold">
                      Full Name *
                    </label>
                    <input
                      id="form-name-input"
                      type="text"
                      required
                      placeholder="e.g. Sterling Brooks"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs p-3 bg-brand-ivory border border-brand-charcoal/10 rounded-[4px] focus:outline-none focus:border-brand-emerald-mid text-brand-charcoal"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-[0.15em] text-brand-charcoal font-semibold">
                      Private Email *
                    </label>
                    <input
                      id="form-email-input"
                      type="email"
                      required
                      placeholder="e.g. s.brooks@familywealth.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-xs p-3 bg-brand-ivory border border-brand-charcoal/10 rounded-[4px] focus:outline-none focus:border-brand-emerald-mid text-brand-charcoal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-[0.15em] text-brand-charcoal font-semibold">
                      Mobile Number *
                    </label>
                    <input
                      id="form-phone-input"
                      type="tel"
                      required
                      placeholder="e.g. +971 50 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs p-3 bg-brand-ivory border border-brand-charcoal/10 rounded-[4px] focus:outline-none focus:border-brand-emerald-mid text-brand-charcoal"
                    />
                  </div>

                  {/* Service dropdown */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-[0.15em] text-brand-charcoal font-semibold">
                      Required Portfolio *
                    </label>
                    <select
                      id="form-service-select"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full text-xs p-3 bg-brand-ivory border border-brand-charcoal/10 rounded-[4px] focus:outline-none focus:border-brand-emerald-mid text-brand-charcoal"
                    >
                      {services.map((srv, index) => (
                        <option key={index} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-[0.15em] text-brand-charcoal font-semibold">
                    Briefing Outline & Assets Involved
                  </label>
                  <textarea
                    id="form-message-input"
                    rows={4}
                    placeholder="Provide properties in scope, desired timelines, or corporate regulatory targets."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full text-xs p-3 bg-brand-ivory border border-brand-charcoal/10 rounded-[4px] focus:outline-none focus:border-brand-emerald-mid text-brand-charcoal"
                  />
                </div>

                {/* Privacy Checkbox */}
                <div className="flex items-start tracking-wide text-xs text-brand-warmgrey space-x-3 pt-2">
                  <input
                    id="form-privacy-checkbox"
                    type="checkbox"
                    required
                    checked={formData.agreeToPrivacy}
                    onChange={(e) => setFormData({ ...formData, agreeToPrivacy: e.target.checked })}
                    className="mt-1 h-4 w-4 rounded border-brand-charcoal/10 text-brand-emerald-mid focus:ring-brand-emerald-mid"
                  />
                  <span>
                    I confirm that the data provided above represents premium corporate instructions. I consent to having this staged file mapped to Oakstone’s secure Zoho database under local UAE privacy laws.
                  </span>
                </div>

                {/* Submit button */}
                <button
                  id="form-submit-btn"
                  type="submit"
                  className="w-full py-4 bg-brand-emerald-deep text-brand-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-brand-emerald-mid transition-all duration-300 rounded-[4px]"
                >
                  Submit & Route to Zoho CRM
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Embedded Calendly Scheduling Widget Container */}
      <section className="bg-brand-linen py-20 border-t border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-emerald-mid font-semibold block">
              SCHEDULE DISCOVERY
            </span>
            <h2 className="text-3xl font-serif font-light text-brand-charcoal">
              Calendly Custom Embed Widget
            </h2>
            <p className="text-xs text-brand-warmgrey font-light">
              Select your required lead advisor, choose a compliant calendar slot, and coordinate the briefing directly without administrative friction.
            </p>
          </div>

          {/* Simulated Calendly Widget - Clean, elegant & fully working */}
          <div className="max-w-4xl mx-auto bg-brand-ivory rounded-lg border border-brand-charcoal/10 overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-12">
            
            {/* Widget Left Column (Consultation details) */}
            <div className="md:col-span-4 bg-brand-emerald-deep text-brand-ivory p-8 flex flex-col justify-between border-r border-brand-emerald-mid/10">
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-brand-linen block">
                    CONSULTING BOARD
                  </span>
                  <h3 className="text-lg font-serif mt-1">Oakstone Consultancy</h3>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-serif italic text-white flex items-center">
                    <Building className="w-4 h-4 mr-2 text-brand-emerald-mid" />
                    Private Consultation
                  </h4>
                  <div className="flex items-center text-xs text-brand-linen space-x-2">
                    <Clock className="w-4 h-4 text-brand-emerald-mid" />
                    <span>30 Minutes Duration</span>
                  </div>
                  <p className="text-[11px] text-brand-linen/80 leading-normal font-light">
                    Direct corporate briefing defining initial capital matrices, risk alignment options, and financing scope.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-emerald-mid/20 space-y-3">
                <span className="text-[9px] uppercase tracking-[0.15em] text-brand-linen block">
                  Assign Lead Advisor:
                </span>
                <div className="flex flex-col gap-2">
                  {['Daniel Oakstone', 'Avegale Stone'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setSelectedConsultant(p)}
                      className={`text-[11px] text-left p-2 rounded-[3px] transition-all font-medium ${
                        selectedConsultant === p
                          ? 'bg-brand-emerald-mid text-white font-semibold'
                          : 'bg-black/10 text-brand-linen hover:bg-black/20'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Widget Right Column (Scheduler Form) */}
            <div className="md:col-span-8 p-8 sm:p-10 space-y-6">
              {bookingSuccess ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 bg-brand-emerald-mid text-white rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl font-medium text-brand-charcoal">
                    Private Appointment Pre-Booked
                  </h4>
                  <p className="text-xs text-brand-warmgrey max-w-sm mx-auto font-light">
                    Your appointment with <strong>{selectedConsultant}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong> has been secure-logged. Booking feeds directly into <strong>Daniel's Google Outlook calendar</strong> and synced to Zoho CRM.
                  </p>
                  <button
                    onClick={resetBooking}
                    className="text-xs uppercase tracking-wider text-brand-emerald-deep font-semibold underline pt-3"
                  >
                    Select Alternative Slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date Selector */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.12em] text-brand-charcoal font-semibold">
                        1. Select Calendar Date
                      </label>
                      <select
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full text-xs p-2.5 bg-brand-linen border border-brand-charcoal/10 rounded-[3px] text-brand-charcoal focus:outline-none"
                      >
                        {availableDates.map((date) => (
                          <option key={date.value} value={date.value}>
                            {date.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Consultant Indicator */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.12em] text-brand-warmgrey font-semibold block">
                        Advisor in Focus
                      </label>
                      <div className="text-xs font-semibold p-2.5 bg-brand-linen rounded-[3px] text-brand-charcoal font-serif">
                        {selectedConsultant}
                      </div>
                    </div>
                  </div>

                  {/* Timeslots */}
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.12em] text-brand-charcoal font-semibold block">
                      2. Choose Available Time Slot
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {timeslots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-2.5 text-xs text-center rounded-[3px] transition-all ${
                            selectedTime === time
                              ? 'bg-brand-emerald-deep text-white font-semibold'
                              : 'bg-brand-linen text-brand-charcoal hover:bg-brand-charcoal/5'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Personal info fields */}
                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        id="booking-name-input"
                        type="text"
                        required
                        placeholder="Your Name"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        className="w-full text-xs p-2.5 bg-brand-linen border border-brand-charcoal/10 rounded-[3px] focus:outline-none text-brand-charcoal"
                      />
                      <input
                        id="booking-email-input"
                        type="email"
                        required
                        placeholder="Your Private Email"
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        className="w-full text-xs p-2.5 bg-brand-linen border border-brand-charcoal/10 rounded-[3px] focus:outline-none text-brand-charcoal"
                      />
                    </div>
                  </div>

                  {/* Submit Booking button */}
                  <button
                    id="booking-submit-btn"
                    type="submit"
                    className="w-full py-3 bg-brand-emerald-mid text-white text-xs uppercase tracking-[0.15em] font-semibold hover:bg-brand-emerald-deep transition-all rounded-[3px]"
                  >
                    Confirm Private Booking
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
