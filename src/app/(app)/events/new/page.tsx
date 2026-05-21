'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, MapPin, Calendar, Users, DollarSign, Tag, FileText, ImageIcon } from 'lucide-react';
import Button from '@/components/ui/Button';

type Category = 'Tech' | 'Design' | 'Founder' | 'Community' | 'Product' | 'Marketing';

const CATEGORIES: Category[] = ['Tech', 'Design', 'Founder', 'Community', 'Product', 'Marketing'];

interface FormState {
  title: string;
  category: Category | '';
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  capacity: string;
  ticketPrice: string;
  description: string;
  sponsorBudgetMin: string;
  sponsorBudgetMax: string;
  openToSponsors: boolean;
}

const initialForm: FormState = {
  title: '',
  category: '',
  date: '',
  startTime: '',
  endTime: '',
  location: '',
  capacity: '',
  ticketPrice: '',
  description: '',
  sponsorBudgetMin: '',
  sponsorBudgetMax: '',
  openToSponsors: true,
};

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

function Input({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full px-4 py-2.5 rounded-xl border border-[#E5E0D8] bg-white text-sm text-[#2C2C2C] placeholder-[#9A9080] focus:outline-none focus:ring-2 focus:ring-[#1C3A2A]/30 focus:border-[#1C3A2A] transition-colors ${className}`}
      {...props}
    />
  );
}

function Textarea({ className = '', ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full px-4 py-2.5 rounded-xl border border-[#E5E0D8] bg-white text-sm text-[#2C2C2C] placeholder-[#9A9080] focus:outline-none focus:ring-2 focus:ring-[#1C3A2A]/30 focus:border-[#1C3A2A] transition-colors resize-none ${className}`}
      {...props}
    />
  );
}

function SectionHeading({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <div className="w-7 h-7 rounded-lg bg-[#1C3A2A]/10 flex items-center justify-center">
        <Icon size={14} className="text-[#1C3A2A]" />
      </div>
      <h2 className="text-sm font-semibold text-[#2C2C2C] uppercase tracking-wider">{children}</h2>
    </div>
  );
}

export default function NewEventPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent, asDraft = false) {
    e.preventDefault();
    // Stub: would POST to API
    console.log({ ...form, status: asDraft ? 'draft' : 'active' });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#1C3A2A]/10 flex items-center justify-center mx-auto mb-5">
          <Calendar size={28} className="text-[#1C3A2A]" />
        </div>
        <h1 className="text-2xl font-bold text-[#2C2C2C] mb-2">Event created!</h1>
        <p className="text-sm text-[#4A4A4A] mb-8">Your event has been saved. You can edit it any time from your dashboard.</p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/dashboard"
            className="px-6 py-2.5 bg-[#1C3A2A] text-white text-sm font-medium rounded-full hover:bg-[#2A5440] transition-colors"
          >
            Back to dashboard
          </Link>
          <Link
            href="/discover"
            className="px-6 py-2.5 border border-[#1C3A2A] text-[#1C3A2A] text-sm font-medium rounded-full hover:bg-[#1C3A2A]/5 transition-colors"
          >
            Browse events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-[#4A4A4A] hover:text-[#1C3A2A] mb-6 transition-colors"
      >
        <ChevronLeft size={16} />
        Dashboard
      </Link>

      <h1 className="text-2xl font-bold text-[#2C2C2C] mb-1">Create a new event</h1>
      <p className="text-sm text-[#4A4A4A] mb-8">Fill in the details below. You can save as a draft and publish later.</p>

      <form onSubmit={(e) => handleSubmit(e, false)} className="flex flex-col gap-8">
        {/* Cover image placeholder */}
        <div className="w-full h-40 rounded-2xl border-2 border-dashed border-[#DDD0BC] bg-[#F9F5F0] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#F0EDE8] transition-colors">
          <ImageIcon size={24} className="text-[#C4A882]" />
          <p className="text-sm text-[#8B6E45] font-medium">Upload cover photo</p>
          <p className="text-xs text-[#4A4A4A]">Recommended: 1600 × 900</p>
        </div>

        {/* Basic info */}
        <section className="bg-white rounded-2xl border border-[#F0EDE8] p-6">
          <SectionHeading icon={FileText}>Event Details</SectionHeading>

          <div className="flex flex-col gap-5">
            <div>
              <FieldLabel required>Event title</FieldLabel>
              <Input
                type="text"
                placeholder="e.g. Founder Dinner: Series A Playbook"
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
                required
              />
            </div>

            <div>
              <FieldLabel required>Category</FieldLabel>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => set('category', cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                      form.category === cat
                        ? 'bg-[#1C3A2A] text-white border-[#1C3A2A]'
                        : 'bg-white text-[#4A4A4A] border-[#E5E0D8] hover:border-[#1C3A2A] hover:text-[#1C3A2A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <FieldLabel required>Description</FieldLabel>
              <Textarea
                rows={4}
                placeholder="What's this event about? Who should come? What will attendees get out of it?"
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                required
              />
            </div>
          </div>
        </section>

        {/* Date & Time */}
        <section className="bg-white rounded-2xl border border-[#F0EDE8] p-6">
          <SectionHeading icon={Calendar}>Date &amp; Time</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-3">
              <FieldLabel required>Date</FieldLabel>
              <Input
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                required
              />
            </div>
            <div>
              <FieldLabel>Start time</FieldLabel>
              <Input
                type="time"
                value={form.startTime}
                onChange={(e) => set('startTime', e.target.value)}
              />
            </div>
            <div>
              <FieldLabel>End time</FieldLabel>
              <Input
                type="time"
                value={form.endTime}
                onChange={(e) => set('endTime', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="bg-white rounded-2xl border border-[#F0EDE8] p-6">
          <SectionHeading icon={MapPin}>Location</SectionHeading>
          <FieldLabel required>Venue / address</FieldLabel>
          <Input
            type="text"
            placeholder="e.g. The Grid, 450 Minna St, San Francisco"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            required
          />
        </section>

        {/* Capacity & Tickets */}
        <section className="bg-white rounded-2xl border border-[#F0EDE8] p-6">
          <SectionHeading icon={Users}>Capacity &amp; Tickets</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel required>Capacity</FieldLabel>
              <Input
                type="number"
                min="1"
                placeholder="e.g. 50"
                value={form.capacity}
                onChange={(e) => set('capacity', e.target.value)}
                required
              />
            </div>
            <div>
              <FieldLabel>Ticket price (USD)</FieldLabel>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9080] text-sm">$</span>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0 for free"
                  className="pl-7"
                  value={form.ticketPrice}
                  onChange={(e) => set('ticketPrice', e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Sponsorship */}
        <section className="bg-white rounded-2xl border border-[#F0EDE8] p-6">
          <SectionHeading icon={DollarSign}>Brand Sponsorship</SectionHeading>

          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-[#2C2C2C]">Open to sponsorship</p>
              <p className="text-xs text-[#4A4A4A]">Allow brands to discover and sponsor this event</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={form.openToSponsors}
              onClick={() => set('openToSponsors', !form.openToSponsors)}
              className={`relative w-11 h-6 rounded-full transition-colors ${form.openToSponsors ? 'bg-[#1C3A2A]' : 'bg-[#DDD0BC]'}`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.openToSponsors ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>

          {form.openToSponsors && (
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div>
                <FieldLabel>Budget range — min</FieldLabel>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9080] text-sm">$</span>
                  <Input
                    type="number"
                    min="0"
                    placeholder="500"
                    className="pl-7"
                    value={form.sponsorBudgetMin}
                    onChange={(e) => set('sponsorBudgetMin', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <FieldLabel>Budget range — max</FieldLabel>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9080] text-sm">$</span>
                  <Input
                    type="number"
                    min="0"
                    placeholder="5000"
                    className="pl-7"
                    value={form.sponsorBudgetMax}
                    onChange={(e) => set('sponsorBudgetMax', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pb-4">
          <Button type="submit" variant="primary" size="md" fullWidth>
            Publish event
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            fullWidth
            onClick={(e) => handleSubmit(e as unknown as React.FormEvent, true)}
          >
            Save as draft
          </Button>
        </div>
      </form>
    </div>
  );
}
