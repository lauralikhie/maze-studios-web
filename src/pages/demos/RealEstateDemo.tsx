import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { DemoBanner } from '@/components/portfolio/DemoBanner';
import { realEstateDemoData, type PropertyListing } from '@/data/demos';
import { cn } from '@/utils/cn';

const PROPERTY_TYPES: Array<'All' | PropertyListing['type']> = [
  'All',
  'Villa',
  'Penthouse',
  'Commercial',
];

export function RealEstateDemo() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | PropertyListing['type']>('All');
  const [activeProperty, setActiveProperty] = useState<PropertyListing | null>(null);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);

  const filteredListings = realEstateDemoData.listings.filter((item) => {
    const matchesType = typeFilter === 'All' || item.type === typeFilter;
    const matchesQuery =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  const handlePropertyEnquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!enquiryName.trim()) return;
    setEnquirySent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#111113]">
      <DemoBanner demoTitle="Aurelia Estates" />

      {/* Header */}
      <header className="border-b border-[#E5E2DA] bg-[#F8F7F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <Building2 className="h-5 w-5 text-[#9A7B4F]" aria-hidden="true" />
            <span className="font-display text-lg font-bold tracking-tight">
              {realEstateDemoData.brandName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#52525B] md:flex">
            <a href="#listings" className="hover:text-[#111113]">
              Listings
            </a>
            <a href="#advisory" className="hover:text-[#111113]">
              Private Advisory
            </a>
          </nav>
          <a
            href="#listings"
            className="rounded-full bg-[#111113] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#27272A]"
          >
            Browse Properties
          </a>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
                Architectural Portfolio · Sample Listings
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                Curated residences &amp; workspaces built to endure.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#52525B]">
                Explore verified residential villas, sky penthouses, and boutique commercial floors with private viewing scheduling.
              </p>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div
            id="listings"
            className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E2DA] bg-white p-4 shadow-sm sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by location or property name..."
                className="w-full rounded-xl bg-[#F8F7F4] py-2.5 pl-10 pr-4 text-sm text-[#111113] placeholder:text-[#71717A] focus:outline-none focus:ring-1 focus:ring-[#111113]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                    typeFilter === type
                      ? 'bg-[#111113] text-white'
                      : 'border border-[#E5E2DA] text-[#52525B] hover:border-[#111113]'
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {filteredListings.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E2DA] bg-white p-12 text-center">
              <p className="text-sm text-[#52525B]">
                No sample properties match your filter. Try clearing the search.
              </p>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2">
              {filteredListings.map((property) => (
                <article
                  key={property.id}
                  className="group overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E5E2DA]">
                    <img
                      src={property.image}
                      alt={property.title}
                      loading="lazy"
                              decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111113]">
                      {property.status}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-medium text-[#9A7B4F]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{property.location}</span>
                        </p>
                        <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#111113]">
                          {property.title}
                        </h2>
                      </div>
                      <span className="font-display text-lg font-bold text-[#111113]">
                        {property.price}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[#52525B]">{property.specs}</p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E5E2DA] pt-4 text-xs">
                      <span className="font-mono text-[#71717A]">{property.area}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProperty(property);
                          setEnquirySent(false);
                        }}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#111113] hover:text-[#9A7B4F]"
                      >
                        <span>View Details &amp; Enquire</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="advisory" className="border-t border-[#E5E2DA] bg-white py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111113]">
              {realEstateDemoData.brandName} · Private Property Advisory
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              Concept Demonstration Website built by Maze Studio. All listings shown are sample projects.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Property Detail & Enquiry Modal */}
      {activeProperty && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProperty.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setActiveProperty(null)}
              aria-label="Close property details"
              className="absolute right-4 top-4 rounded-full bg-[#F8F7F4] p-2 text-[#111113]"
            >
              <X className="h-4 w-4" />
            </button>

            <img
              src={activeProperty.image}
              alt={activeProperty.title}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />

            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#9A7B4F]">
                  {activeProperty.type} · {activeProperty.location}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#111113]">
                  {activeProperty.title}
                </h3>
              </div>
              <span className="font-display text-2xl font-bold text-[#111113]">
                {activeProperty.price}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
              {activeProperty.summary}
            </p>

            <ul className="mt-5 grid gap-2 border-y border-[#E5E2DA] py-4 text-xs text-[#111113] sm:grid-cols-2">
              {activeProperty.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9A7B4F]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {enquirySent ? (
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#F8F7F4] p-4 text-sm text-[#111113]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                <p>
                  Demo viewing request previewed for <strong>{enquiryName}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePropertyEnquiry} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  required
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  placeholder="Your name for a private viewing..."
                  className="flex-1 rounded-full border border-[#E5E2DA] px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#111113] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#27272A]"
                >
                  Request Viewing
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
