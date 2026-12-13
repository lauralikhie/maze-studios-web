import { useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { DemoBanner } from '@/components/portfolio/DemoBanner';
import { dentalDemoData, type DentalTreatment } from '@/data/demos';
import { cn } from '@/utils/cn';

const CATEGORIES: Array<'All' | DentalTreatment['category']> = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

export function DentalDemo() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | DentalTreatment['category']
  >('All');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    dentalDemoData.treatments[0].name
  );
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const filteredTreatments =
    selectedCategory === 'All'
      ? dentalDemoData.treatments
      : dentalDemoData.treatments.filter((t) => t.category === selectedCategory);

  const openBookingWith = (treatmentName?: string) => {
    if (treatmentName) setSelectedTreatment(treatmentName);
    setBookingConfirmed(false);
    setBookingOpen(true);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;
    setBookingConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#11181C]">
      <DemoBanner demoTitle="Verve Dental Studio" />

      {/* Clinic Header */}
      <header className="border-b border-[#E3ECEB] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8">
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-[#164E4A]">
              {dentalDemoData.clinicName}
            </span>
            <span className="block text-[11px] text-[#5B706F]">
              {dentalDemoData.tagline}
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#3D5250] md:flex">
            <a href="#treatments" className="hover:text-[#164E4A]">
              Treatments
            </a>
            <a href="#specialists" className="hover:text-[#164E4A]">
              Specialists
            </a>
            <a href="#clinic-care" className="hover:text-[#164E4A]">
              Clinic Standards
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openBookingWith()}
            className="rounded-full bg-[#164E4A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#113D3A]"
          >
            Book Appointment
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[#F2F7F6] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#164E4A] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Calm, Evidence-Led Dental Care</span>
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0F2927] sm:text-5xl">
              Precision dentistry designed around your comfort.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#465E5C] sm:text-lg">
              From routine preventive checkups to guided dental implants and clear aligners, we explain every option clearly before any treatment begins.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => openBookingWith()}
                className="inline-flex items-center gap-2 rounded-full bg-[#164E4A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#113D3A]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Schedule Consultation</span>
              </button>
              <a
                href="#treatments"
                className="inline-flex items-center rounded-full border border-[#BBD0CE] bg-white px-6 py-3.5 text-sm font-semibold text-[#164E4A] transition-colors hover:border-[#164E4A]"
              >
                Explore Treatments
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#DCE7E6] bg-white p-2 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80"
                alt="Bright modern dental treatment suite"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Explorer */}
      <section id="treatments" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#164E4A]">
                Dental Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2927]">
                Comprehensive care under one roof
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                    selectedCategory === cat
                      ? 'bg-[#164E4A] text-white'
                      : 'border border-[#D7E4E2] text-[#465E5C] hover:border-[#164E4A]'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTreatments.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E3ECEB] bg-[#F9FCFB] p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#164E4A]">
                      {item.category}
                    </span>
                    <span className="text-[#5B706F]">{item.duration}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0F2927]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#465E5C]">
                    {item.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openBookingWith(item.name)}
                  className="mt-6 inline-flex items-center text-xs font-semibold text-[#164E4A] underline underline-offset-4 hover:text-[#0F2927]"
                >
                  Book this treatment →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists */}
      <section id="specialists" className="bg-[#F2F7F6] py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#164E4A]">
            Our Doctors (Sample Profiles)
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2927]">
            Experienced specialists who listen first
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {dentalDemoData.doctors.map((doc) => (
              <article
                key={doc.name}
                className="overflow-hidden rounded-2xl border border-[#DCE7E6] bg-white"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  loading="lazy"
                              decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#0F2927]">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#164E4A]">
                    {doc.role}
                  </p>
                  <p className="mt-1 text-xs text-[#5B706F]">{doc.qualification}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Standards & Contact */}
      <section id="clinic-care" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 sm:px-8 lg:grid-cols-3">
          <div className="flex items-start gap-4 rounded-2xl border border-[#E3ECEB] p-6">
            <Shield className="h-6 w-6 shrink-0 text-[#164E4A]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-bold text-[#0F2927]">
                Class-B Autoclave Sterilization
              </h3>
              <p className="mt-1 text-sm text-[#465E5C]">
                Every instrument is sealed, sterilized, and tracked between patient visits.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl border border-[#E3ECEB] p-6">
            <Clock className="h-6 w-6 shrink-0 text-[#164E4A]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-bold text-[#0F2927]">
                Clinic Hours
              </h3>
              <p className="mt-1 text-sm text-[#465E5C]">{dentalDemoData.hours}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl border border-[#E3ECEB] p-6">
            <MapPin className="h-6 w-6 shrink-0 text-[#164E4A]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-bold text-[#0F2927]">
                Location
              </h3>
              <p className="mt-1 text-sm text-[#465E5C]">{dentalDemoData.address}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E3ECEB] bg-[#0F2927] py-10 text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-4 px-5 text-xs text-white/70 sm:flex-row sm:px-8">
          <p>
            {dentalDemoData.clinicName} · Concept Demonstration Website built by Maze Studio
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dentalDemoData.phone}</span>
          </p>
        </div>
      </footer>

      {/* Interactive Appointment Request Modal */}
      {bookingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request dental appointment"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              aria-label="Close appointment dialog"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#5B706F] hover:bg-[#F2F7F6]"
            >
              <X className="h-5 w-5" />
            </button>

            {bookingConfirmed ? (
              <div className="py-6 text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-[#164E4A]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F2927]">
                  Demo Request Previewed
                </h3>
                <p className="mt-2 text-sm text-[#465E5C]">
                  Thank you, {patientName}. In a live clinic website, this request for{' '}
                  <strong>{selectedTreatment}</strong> would notify the front desk and trigger a WhatsApp confirmation.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  className="mt-6 rounded-full bg-[#164E4A] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <h3 className="font-display text-xl font-bold text-[#0F2927]">
                  Request an Appointment
                </h3>
                <p className="text-xs text-[#5B706F]">
                  Interactive demo form — no data is stored.
                </p>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2927]">
                    Treatment
                  </label>
                  <select
                    value={selectedTreatment}
                    onChange={(e) => setSelectedTreatment(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D7E4E2] px-3.5 py-2.5 text-sm"
                  >
                    {dentalDemoData.treatments.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2927]">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-xl border border-[#D7E4E2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2927]">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+91 98765..."
                      className="mt-1 w-full rounded-xl border border-[#D7E4E2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2927]">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#D7E4E2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#164E4A] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113D3A]"
                >
                  Confirm Demo Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
