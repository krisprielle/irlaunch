'use client';

import React, { useState } from 'react';
import { Search, MapPin, X, Compass } from 'lucide-react';
import EventCard, { EventCardData } from '@/components/events/EventCard';

const ALL_EVENTS: EventCardData[] = [
  {
    id: '1',
    title: 'Founder Dinner: Series A Playbook',
    organizer: 'a16z Sandbox',
    date: 'May 22, 2026',
    location: 'SoHo, New York',
    attendees: 42,
    capacity: 50,
    category: 'Founder',
    status: 'active',
  },
  {
    id: '2',
    title: 'SF Design & Product Night',
    organizer: 'Figma Community',
    date: 'Jun 3, 2026',
    location: 'SOMA, San Francisco',
    attendees: 28,
    capacity: 75,
    category: 'Design',
    status: 'active',
  },
  {
    id: '3',
    title: 'AI Builder Meetup: NYC Edition',
    organizer: 'HF NYC',
    date: 'Jun 7, 2026',
    location: 'Flatiron, New York',
    attendees: 60,
    capacity: 80,
    category: 'Tech',
    status: 'active',
  },
  {
    id: '4',
    title: 'Community Happy Hour — Austin',
    organizer: 'Capital Factory',
    date: 'Jun 10, 2026',
    location: 'Austin, TX',
    attendees: 15,
    capacity: 60,
    category: 'Community',
    status: 'active',
  },
  {
    id: '5',
    title: 'Growth Marketing Summit',
    organizer: 'MKT.IRL',
    date: 'Jun 14, 2026',
    location: 'Brooklyn, New York',
    attendees: 90,
    capacity: 120,
    category: 'Marketing',
    status: 'active',
  },
  {
    id: '6',
    title: 'Product Critique Circle',
    organizer: 'Reforge Alumni',
    date: 'Jun 18, 2026',
    location: 'Mission, San Francisco',
    attendees: 22,
    capacity: 30,
    category: 'Product',
    status: 'active',
  },
  {
    id: '7',
    title: 'Startup Legal 101: Cap Tables & Safe Notes',
    organizer: 'YC Alumni Network',
    date: 'Jun 20, 2026',
    location: 'Mountain View, CA',
    attendees: 55,
    capacity: 100,
    category: 'Founder',
    status: 'active',
  },
  {
    id: '8',
    title: 'Web3 & AI Convergence Forum',
    organizer: 'Ethereum NYC',
    date: 'Jun 25, 2026',
    location: 'Midtown, New York',
    attendees: 70,
    capacity: 150,
    category: 'Tech',
    status: 'active',
  },
  {
    id: '9',
    title: 'Design Systems Deep Dive',
    organizer: 'Clarity Conf',
    date: 'Jul 1, 2026',
    location: 'Chicago, IL',
    attendees: 35,
    capacity: 80,
    category: 'Design',
    status: 'active',
  },
];

const CATEGORIES = ['All', 'Tech', 'Design', 'Founder', 'Community', 'Product', 'Marketing'];
const CITIES = ['All Cities', 'New York', 'San Francisco', 'Austin', 'Chicago'];

const categoryColors: Record<string, string> = {
  Tech: 'bg-[#1C3A2A]/10 text-[#1C3A2A]',
  Design: 'bg-[#C4A882]/20 text-[#8B6E45]',
  Founder: 'bg-[#2C2C2C]/10 text-[#2C2C2C]',
  Community: 'bg-emerald-50 text-emerald-700',
  Product: 'bg-[#2A5440]/10 text-[#2A5440]',
  Marketing: 'bg-amber-50 text-amber-700',
};

export default function DiscoverPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [city, setCity] = useState('All Cities');

  const filtered = ALL_EVENTS.filter((e) => {
    const matchesSearch =
      !search ||
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.organizer.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || e.category === category;
    const matchesCity = city === 'All Cities' || e.location.toLowerCase().includes(city.toLowerCase());
    return matchesSearch && matchesCategory && matchesCity;
  });

  const featuredEvent = ALL_EVENTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Compass size={15} className="text-[#C4A882]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#8B6E45]">Discover</span>
        </div>
        <h1 className="text-2xl font-bold text-[#2C2C2C]">Events near you</h1>
        <p className="text-sm text-[#4A4A4A] mt-1">
          Find in-person startup events, meetups, and launch parties happening in your city.
        </p>
      </div>

      {/* Search bar */}
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9080]" />
        <input
          type="text"
          placeholder="Search events, organizers, or locations…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-10 py-3 rounded-xl border border-[#E5E0D8] bg-white text-sm placeholder-[#9A9080] focus:outline-none focus:ring-2 focus:ring-[#1C3A2A]/30 focus:border-[#1C3A2A] transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9A9080] hover:text-[#2C2C2C]"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 flex-1 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                category === cat
                  ? 'bg-[#1C3A2A] text-white border-[#1C3A2A]'
                  : 'bg-white text-[#4A4A4A] border-[#E5E0D8] hover:border-[#1C3A2A] hover:text-[#1C3A2A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* City select */}
        <div className="relative flex-shrink-0">
          <MapPin size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9080]" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="pl-8 pr-8 py-1.5 rounded-full border border-[#E5E0D8] bg-white text-xs font-medium text-[#4A4A4A] focus:outline-none focus:ring-2 focus:ring-[#1C3A2A]/30 focus:border-[#1C3A2A] appearance-none cursor-pointer transition-colors hover:border-[#1C3A2A]"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Featured event (shown when no search/filter) */}
      {!search && category === 'All' && city === 'All Cities' && (
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6E45] mb-3">Featured this week</p>
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1C3A2A] to-[#2A5440] p-8 text-white">
            <div className="absolute inset-0 opacity-10 bg-[url('/noise.png')] bg-repeat" />
            <div className="relative">
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mb-3 ${categoryColors[featuredEvent.category] || 'bg-white/20 text-white'}`}>
                {featuredEvent.category}
              </span>
              <h2 className="text-2xl font-bold mb-2">{featuredEvent.title}</h2>
              <p className="text-sm text-white/70 mb-1">{featuredEvent.organizer}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-white/80">
                <span>{featuredEvent.date}</span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {featuredEvent.location}
                </span>
                <span>
                  {featuredEvent.attendees}/{featuredEvent.capacity} attending
                </span>
              </div>
              <button className="mt-5 px-6 py-2.5 bg-white text-[#1C3A2A] text-sm font-semibold rounded-full hover:bg-[#F9F5F0] transition-colors">
                RSVP now — {featuredEvent.capacity - featuredEvent.attendees} spots left
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-[#4A4A4A]">
          <span className="font-semibold text-[#2C2C2C]">{filtered.length}</span> events
          {category !== 'All' && ` in ${category}`}
          {city !== 'All Cities' && ` near ${city}`}
        </p>
        {(search || category !== 'All' || city !== 'All Cities') && (
          <button
            onClick={() => { setSearch(''); setCategory('All'); setCity('All Cities'); }}
            className="text-xs text-[#1C3A2A] font-medium hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} variant="grid" />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Compass size={36} className="text-[#DDD0BC] mx-auto mb-3" />
          <p className="text-sm font-medium text-[#2C2C2C]">No events found</p>
          <p className="text-xs text-[#4A4A4A] mt-1">Try a different city or category</p>
          <button
            onClick={() => { setSearch(''); setCategory('All'); setCity('All Cities'); }}
            className="mt-4 text-sm text-[#1C3A2A] font-medium hover:underline"
          >
            Show all events
          </button>
        </div>
      )}
    </div>
  );
}
