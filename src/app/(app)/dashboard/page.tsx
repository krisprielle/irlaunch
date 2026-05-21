import React from 'react';
import Link from 'next/link';
import { TrendingUp, Users, DollarSign, Calendar, ArrowRight, Plus } from 'lucide-react';
import EventCard, { EventCardData } from '@/components/events/EventCard';

const upcomingEvents: EventCardData[] = [
  {
    id: '1',
    title: 'Founder Dinner: Series A Playbook',
    organizer: 'IRLaunch',
    date: 'May 22, 2026',
    location: 'SoHo, New York',
    attendees: 42,
    capacity: 50,
    category: 'Founder',
    status: 'confirmed',
  },
  {
    id: '2',
    title: 'SF Design & Product Night',
    organizer: 'IRLaunch',
    date: 'Jun 3, 2026',
    location: 'SOMA, San Francisco',
    attendees: 28,
    capacity: 75,
    category: 'Design',
    status: 'active',
  },
  {
    id: '3',
    title: 'Community Happy Hour',
    organizer: 'IRLaunch',
    date: 'Jun 10, 2026',
    location: 'Austin, TX',
    attendees: 15,
    capacity: 60,
    category: 'Community',
    status: 'draft',
  },
];

const recentActivity = [
  { id: '1', type: 'rsvp', message: 'Jordan Lee RSVP\'d to Founder Dinner', time: '2 min ago' },
  { id: '2', type: 'sponsor', message: 'Stripe confirmed $2,500 sponsorship', time: '1 hr ago' },
  { id: '3', type: 'rsvp', message: '3 new attendees joined SF Design Night', time: '3 hr ago' },
  { id: '4', type: 'match', message: 'New brand match: Notion (94% fit)', time: '5 hr ago' },
];

const stats = [
  { label: 'Total Attendees', value: '1,240', delta: '+18%', icon: Users, color: 'text-[#1C3A2A]', bg: 'bg-[#1C3A2A]/10' },
  { label: 'Sponsorship Revenue', value: '$14,800', delta: '+32%', icon: DollarSign, color: 'text-[#8B6E45]', bg: 'bg-[#C4A882]/20' },
  { label: 'Events This Year', value: '9', delta: '+3 vs last', icon: Calendar, color: 'text-[#2A5440]', bg: 'bg-[#2A5440]/10' },
  { label: 'Avg. Fill Rate', value: '74%', delta: '+9pts', icon: TrendingUp, color: 'text-emerald-700', bg: 'bg-emerald-50' },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#2C2C2C]">Good morning, Kristen</h1>
          <p className="text-sm text-[#4A4A4A] mt-1">You have 2 events coming up this month.</p>
        </div>
        <Link
          href="/events/new"
          className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C3A2A] text-white text-sm font-medium rounded-full hover:bg-[#2A5440] transition-colors"
        >
          <Plus size={14} />
          New Event
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, delta, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#F0EDE8] p-5">
            <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon size={17} className={color} />
            </div>
            <p className="text-2xl font-bold text-[#2C2C2C]">{value}</p>
            <p className="text-xs text-[#4A4A4A] mt-0.5">{label}</p>
            <p className="text-xs font-medium text-emerald-600 mt-1">{delta}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming events */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-[#2C2C2C]">Upcoming Events</h2>
            <Link href="/events" className="text-xs text-[#1C3A2A] font-medium flex items-center gap-1 hover:underline">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} variant="list" />
            ))}
          </div>
        </div>

        {/* Right column: activity + brand matches */}
        <div className="flex flex-col gap-6">
          {/* Activity feed */}
          <div className="bg-white rounded-2xl border border-[#F0EDE8] p-5">
            <h2 className="text-base font-semibold text-[#2C2C2C] mb-4">Recent Activity</h2>
            <ul className="flex flex-col gap-3">
              {recentActivity.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.type === 'sponsor' ? 'bg-[#C4A882]' : item.type === 'match' ? 'bg-[#1C3A2A]' : 'bg-emerald-400'}`} />
                  <div>
                    <p className="text-sm text-[#2C2C2C] leading-snug">{item.message}</p>
                    <p className="text-xs text-[#4A4A4A] mt-0.5">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand match nudge */}
          <div className="bg-[#1C3A2A] rounded-2xl p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={15} className="text-[#C4A882]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C4A882]">New Matches</span>
            </div>
            <p className="text-sm font-medium mb-1">3 brands want to sponsor your next event</p>
            <p className="text-xs text-white/70 mb-4">Top match: Notion · 94% audience fit</p>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-full transition-colors"
            >
              View matches <ArrowRight size={13} />
            </Link>
          </div>

          {/* Quick links */}
          <div className="bg-white rounded-2xl border border-[#F0EDE8] p-5">
            <h2 className="text-sm font-semibold text-[#2C2C2C] mb-3">Quick actions</h2>
            <div className="flex flex-col gap-2">
              {[
                { href: '/events/new', label: 'Create an event' },
                { href: '/brands', label: 'Browse brand marketplace' },
                { href: '/discover', label: 'Discover events near you' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center justify-between text-sm text-[#4A4A4A] hover:text-[#1C3A2A] py-1.5 border-b border-[#F0EDE8] last:border-0 transition-colors"
                >
                  {label}
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
