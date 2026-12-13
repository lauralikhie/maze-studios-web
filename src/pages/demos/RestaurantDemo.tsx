import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, MessageCircle, Utensils } from 'lucide-react';
import { DemoBanner } from '@/components/portfolio/DemoBanner';
import { restaurantDemoData, type MenuItem } from '@/data/demos';
import { getWhatsAppUrl } from '@/config/siteConfig';
import { cn } from '@/utils/cn';

const MENU_CATEGORIES: MenuItem['category'][] = [
  'Small Plates',
  'Wood-Fired Mains',
  'Breads & Sides',
  'Desserts & Drinks',
];

export function RestaurantDemo() {
  const [activeCategory, setActiveCategory] =
    useState<MenuItem['category']>('Small Plates');
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('7:30 PM');
  const [guestName, setGuestName] = useState('');
  const [reserved, setReserved] = useState(false);

  const visibleMenu = restaurantDemoData.menu.filter(
    (item) => item.category === activeCategory
  );

  const handleReserve = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setReserved(true);
  };

  return (
    <div className="min-h-screen bg-[#161210] text-[#FAF5EE]">
      <DemoBanner demoTitle="Saffron & Ember" />

      {/* Restaurant Header */}
      <header className="border-b border-white/10 bg-[#161210]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8">
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-[#FAF5EE]">
              {restaurantDemoData.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#D97736]">
              {restaurantDemoData.subtitle}
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-[#FAF5EE]/80 md:flex">
            <a href="#menu" className="hover:text-white">
              Menu
            </a>
            <a href="#hours" className="hover:text-white">
              Hours &amp; Location
            </a>
            <a href="#reserve" className="hover:text-white">
              Reservations
            </a>
          </nav>

          <a
            href="#reserve"
            className="rounded-full bg-[#C4552D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#A9431F]"
          >
            Reserve a Table
          </a>
        </div>
      </header>

      {/* Atmospheric Hero */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D97736]">
              Seasonal Wood-Fired Dining
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Wood-fired flavours, crafted for unhurried evenings.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#FAF5EE]/75 sm:text-lg">
              Seasonal local produce, slow-fermented sourdoughs, and an open hearth kitchen built around warm hospitality.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#C4552D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A9431F]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Reserve a Table</span>
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Explore Menu</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80"
                alt="Warm ambient dining room"
                className="aspect-[3/4] w-full rounded-2xl object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80"
                alt="Wood-fired artisan dish"
                className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu */}
      <section id="menu" className="bg-[#FAF5EE] py-16 text-[#1E1916] sm:py-24">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4552D]">
              Sample Curated Menu
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              From the Hearth &amp; Pantry
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'rounded-full px-5 py-2 text-xs font-semibold transition-colors',
                  activeCategory === category
                    ? 'bg-[#1E1916] text-[#FAF5EE]'
                    : 'border border-[#D9CFC2] text-[#5E5248] hover:border-[#1E1916]'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10 divide-y divide-[#E4DBCE] border-y border-[#E4DBCE]">
            {visibleMenu.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-bold text-[#1E1916]">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="rounded-full border border-[#D9CFC2] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C4552D]">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#5E5248]">{item.description}</p>
                </div>
                <span className="font-display text-lg font-bold text-[#1E1916]">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours, Location & Table Reservation */}
      <section id="reserve" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div id="hours" className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D97736]">
              Visit Us
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              Hours &amp; Location
            </h2>

            <div className="space-y-4 border-t border-white/10 pt-6 text-sm text-[#FAF5EE]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97736]" aria-hidden="true" />
                <span>{restaurantDemoData.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97736]" aria-hidden="true" />
                <div className="space-y-2">
                  {restaurantDemoData.hours.map((h) => (
                    <div key={h.days}>
                      <p className="font-semibold text-white">{h.days}</p>
                      <p className="text-xs text-[#FAF5EE]/65">{h.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(
                'Hi, I would like to reserve a table at Saffron & Ember (Demo enquiry).'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/50"
            >
              <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#211B18] p-6 sm:p-8">
              {reserved ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#4ADE80]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-2xl font-bold">
                    Table Request Previewed
                  </h3>
                  <p className="mt-2 text-sm text-[#FAF5EE]/75">
                    Demo reservation for <strong>{guestName}</strong> ({guests} at{' '}
                    {time}). In a live restaurant site, this connects directly to your booking desk or WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReserved(false)}
                    className="mt-6 rounded-full bg-[#C4552D] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Modify Demo Booking
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReserve} className="space-y-4">
                  <h3 className="font-display text-2xl font-bold">
                    Reserve a Table
                  </h3>
                  <p className="text-xs text-[#FAF5EE]/60">
                    Interactive sample reservation form.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-medium text-[#FAF5EE]/80">
                        Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/15 bg-[#161210] px-3 py-2.5 text-sm text-white"
                      >
                        <option>2 Guests</option>
                        <option>4 Guests</option>
                        <option>6 Guests</option>
                        <option>Private Table (8+)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#FAF5EE]/80">
                        Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/15 bg-[#161210] px-3 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#FAF5EE]/80">
                        Time
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/15 bg-[#161210] px-3 py-2.5 text-sm text-white"
                      >
                        <option>1:00 PM</option>
                        <option>7:30 PM</option>
                        <option>8:30 PM</option>
                        <option>9:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#FAF5EE]/80">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1 w-full rounded-xl border border-white/15 bg-[#161210] px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#C4552D] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A9431F]"
                  >
                    Request Table
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-[#FAF5EE]/50">
        {restaurantDemoData.name} · Concept Demonstration Website built by Maze Studio
      </footer>
    </div>
  );
}
