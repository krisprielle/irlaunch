'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, TrendingUp, X } from 'lucide-react';
import BrandCard, { BrandCardData } from '@/components/brands/BrandCard';
import Badge from '@/components/ui/Badge';

const BRANDS: BrandCardData[] = [
  {
    id: '1',
    name: 'Notion',
    industry: 'Productivity SaaS',
    budgetMin: 2000,
    budgetMax: 10000,
    fitScore: 94,
    description: 'Notion is looking to reach startup founders and builders at in-person events. Perfect for product demos and community activations.',
    logoInitials: 'NO',
    logoColor: '#2C2C2C',
    tags: ['Founders', 'Builders', 'Product', 'SaaS'],
  },
  {
    id: '2',
    name: 'Stripe',
    industry: 'Fintech',
    budgetMin: 5000,
    budgetMax: 25000,
    fitScore: 91,
    description: 'Stripe sponsors high-quality startup events to connect with early-stage founders in the payments and e-commerce space.',
    logoInitials: 'ST',
    logoColor: '#635BFF',
    tags: ['Fintech', 'Founders', 'E-commerce', 'Series A+'],
  },
  {
    id: '3',
    name: 'Figma',
    industry: 'Design Tools',
    budgetMin: 1500,
    budgetMax: 8000,
    fitScore: 88,
    description: 'Figma wants to be present at design and product events attended by PMs, designers, and engineers.',
    logoInitials: 'FG',
    logoColor: '#F24E1E',
    tags: ['Design', 'Product', 'Engineers', 'Tech'],
  },
  {
    id: '4',
    name: 'Linear',
    industry: 'Project Management',
    budgetMin: 1000,
    budgetMax: 5000,
    fitScore: 85,
    description: 'Linear is sponsoring focused engineering and product meetups to reach engineering-forward teams.',
    logoInitials: 'LN',
    logoColor: '#5E6AD2',
    tags: ['Engineering', 'Product', 'Startups'],
  },
  {
    id: '5',
    name: 'Brex',
    industry: 'Fintech / Banking',
    budgetMin: 3000,
    budgetMax: 15000,
    fitScore: 82,
    description: 'Brex targets early-stage and seed-funded startups at founder dinners and launch events.',
    logoInitials: 'BX',
    logoColor: '#FF6240',
    tags: ['Founders', 'Seed', 'Fintech', 'Finance'],
  },
  {
    id: '6',
    name: 'Loom',
    industry: 'Communication SaaS',
    budgetMin: 500,
    budgetMax: 3000,
    fitScore: 77,
    description: 'Loom focuses on remote-first startup communities and hybrid team events.',
    logoInitials: 'LO',
    logoColor: '#625DF5',
    tags: ['Remote', 'Community', 'Startups', 'SaaS'],
  },
];

const INDUSTRIES = ['All', 'Fintech', 'SaaS', 'Design Tools', 'Productivity', 'Communication'];
const BUDGET_RANGES = ['Any', '$0–$2k', '$2k–$5k', '$5k–$15k', '$15k+'];

function budgetInRange(brand: BrandCardData, range: string): boolean {
  if (range === 'Any') return true;
  if (range === '$0–$2k') return brand.budgetMin <= 2000;
  if (range === '$2k–$5k') return brand.budgetMin <= 5000 && brand.budgetMax >= 2000;
  if (range === '$5k–$15k') return brand.budgetMin <= 15000 && brand.budgetMax >= 5000;
  if (range === '$15k+') return brand.budgetMax >= 15000;
  return true;
}

export default function BrandsPage() {
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('All');
  const [budget, setBudget] = useState('Any');
  const [showFilters, setShowFilters] = useState(false);
  const [requested, setRequested] = useState<Set<string>>(new Set());

  const filtered = BRANDS.filter((b) => {
    const matchesSearch =
      !search ||
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.industry.toLowerCase().includes(search.toLowerCase()) ||
      b.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesIndustry = industry === 'All' || b.industry.toLowerCase().includes(industry.toLowerCase());
    const matchesBudget = budgetInRange(b, budget);
    return matchesSearch && matchesIndustry && matchesBudget;
  });

  function handleRequest(id: string) {
    setRequested((prev) => new Set(prev).add(id));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={16} className="text-[#C4A882]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#8B6E45]">Brand Marketplace</span>
        </div>
        <h1 className="text-2xl font-bold text-[#2C2C2C]">Find your perfect sponsor</h1>
        <p className="text-sm text-[#4A4A4A] mt-1">
          Browse brands actively looking to sponsor startup events. Match scores are based on your audience and event category.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9080]" />
          <input
            type="text"
            placeholder="Search brands, industries, or tags…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E5E0D8] bg-white text-sm placeholder-[#9A9080] focus:outline-none focus:ring-2 focus:ring-[#1C3A2A]/30 focus:border-[#1C3A2A] transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9080] hover:text-[#2C2C2C]"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            showFilters
              ? 'bg-[#1C3A2A] text-white border-[#1C3A2A]'
              : 'bg-white text-[#4A4A4A] border-[#E5E0D8] hover:border-[#1C3A2A] hover:text-[#1C3A2A]'
          }`}
        >
          <SlidersHorizontal size={14} />
          Filters
          {(industry !== 'All' || budget !== 'Any') && (
            <span className="w-4 h-4 rounded-full bg-[#C4A882] text-white text-[10px] font-bold flex items-center justify-center">
              {(industry !== 'All' ? 1 : 0) + (budget !== 'Any' ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white rounded-2xl border border-[#F0EDE8] p-5 mb-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <p className="text-xs font-semibold text-[#4A4A4A] uppercase tracking-wider mb-2">Industry</p>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setIndustry(ind)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                      industry === ind
                        ? 'bg-[#1C3A2A] text-white border-[#1C3A2A]'
                        : 'bg-white text-[#4A4A4A] border-[#E5E0D8] hover:border-[#1C3A2A]'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-[#4A4A4A] uppercase tracking-wider mb-2">Sponsorship Budget</p>
              <div className="flex flex-wrap gap-2">
                {BUDGET_RANGES.map((range) => (
                  <button
                    key={range}
                    onClick={() => setBudget(range)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                      budget === range
                        ? 'bg-[#1C3A2A] text-white border-[#1C3A2A]'
                        : 'bg-white text-[#4A4A4A] border-[#E5E0D8] hover:border-[#1C3A2A]'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-[#4A4A4A]">
          <span className="font-semibold text-[#2C2C2C]">{filtered.length}</span> brands available
        </p>
        <div className="flex items-center gap-2 text-xs text-[#4A4A4A]">
          <span className="w-2 h-2 rounded-full bg-[#1C3A2A]" />
          Sorted by match score
        </div>
      </div>

      {/* Brand grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((brand) =>
            requested.has(brand.id) ? (
              <div
                key={brand.id}
                className="bg-white rounded-2xl border border-[#F0EDE8] p-6 flex flex-col items-center justify-center gap-3 min-h-[240px]"
              >
                <div className="w-10 h-10 rounded-full bg-[#1C3A2A]/10 flex items-center justify-center">
                  <TrendingUp size={18} className="text-[#1C3A2A]" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-[#2C2C2C] text-sm">{brand.name}</p>
                  <Badge variant="confirmed" className="mt-2">Request sent</Badge>
                </div>
                <p className="text-xs text-[#4A4A4A] text-center">
                  {brand.name} will be notified about your event.
                </p>
              </div>
            ) : (
              <BrandCard key={brand.id} brand={brand} onRequest={handleRequest} />
            )
          )}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-sm font-medium text-[#2C2C2C]">No brands match your filters</p>
          <p className="text-xs text-[#4A4A4A] mt-1">Try adjusting your search or filters</p>
          <button
            onClick={() => { setSearch(''); setIndustry('All'); setBudget('Any'); }}
            className="mt-4 text-sm text-[#1C3A2A] font-medium hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
