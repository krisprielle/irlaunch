import React from 'react';
import { MapPin, Calendar, Users } from 'lucide-react';
import Badge from '../ui/Badge';

export interface EventCardData {
  id: string;
  title: string;
  organizer: string;
  date: string;
  location: string;
  attendees: number;
  capacity: number;
  category: string;
  status?: 'confirmed' | 'pending' | 'active' | 'draft';
  coverColor?: string;
}

interface EventCardProps {
  event: EventCardData;
  variant?: 'grid' | 'list';
}

const categoryColors: Record<string, string> = {
  'Tech': 'from-[#1C3A2A] to-[#2A5440]',
  'Design': 'from-[#8B6E45] to-[#C4A882]',
  'Founder': 'from-[#2C2C2C] to-[#4A4A4A]',
  'Community': 'from-[#1C3A2A] to-[#8B6E45]',
  'Product': 'from-[#2A5440] to-[#1C3A2A]',
  'Marketing': 'from-[#C4A882] to-[#8B6E45]',
};

export default function EventCard({ event, variant = 'grid' }: EventCardProps) {
  const gradient = categoryColors[event.category] || 'from-[#1C3A2A] to-[#2A5440]';
  const fill = Math.round((event.attendees / event.capacity) * 100);

  if (variant === 'list') {
    return (
      <div className="bg-white rounded-2xl border border-[#F0EDE8] p-4 flex gap-4 hover:shadow-md transition-shadow">
        <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${gradient} flex-shrink-0`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-[#4A4A4A] font-medium mb-0.5">{event.organizer}</p>
              <h3 className="font-semibold text-[#2C2C2C] leading-tight">{event.title}</h3>
            </div>
            {event.status && <Badge variant={event.status}>{event.status}</Badge>}
          </div>
          <div className="flex flex-wrap gap-3 mt-2 text-xs text-[#4A4A4A]">
            <span className="flex items-center gap-1">
              <Calendar size={11} />
              {event.date}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {event.location}
            </span>
            <span className="flex items-center gap-1">
              <Users size={11} />
              {event.attendees}/{event.capacity}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#F0EDE8] hover:shadow-md transition-all duration-200 group cursor-pointer">
      {/* Photo/gradient cover */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient}`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="text-white/80 text-xs font-medium uppercase tracking-wider">
            {event.category}
          </span>
        </div>
        {event.status && (
          <div className="absolute top-3 right-3">
            <Badge variant={event.status}>{event.status}</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-xs text-[#C4A882] font-medium uppercase tracking-wider mb-1">
          {event.organizer}
        </p>
        <h3 className="font-semibold text-[#2C2C2C] leading-snug mb-3 group-hover:text-[#1C3A2A] transition-colors">
          {event.title}
        </h3>

        <div className="flex flex-col gap-1.5 text-sm text-[#4A4A4A]">
          <div className="flex items-center gap-2">
            <Calendar size={13} className="text-[#C4A882] flex-shrink-0" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={13} className="text-[#C4A882] flex-shrink-0" />
            <span>{event.location}</span>
          </div>
        </div>

        {/* Capacity bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-[#4A4A4A] mb-1">
            <span className="flex items-center gap-1">
              <Users size={11} />
              {event.attendees} attending
            </span>
            <span>{fill}% full</span>
          </div>
          <div className="h-1.5 bg-[#F0EDE8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1C3A2A] rounded-full transition-all"
              style={{ width: `${fill}%` }}
            />
          </div>
        </div>

        <button className="mt-4 w-full text-sm font-medium text-[#1C3A2A] border border-[#1C3A2A] rounded-full py-2 hover:bg-[#1C3A2A] hover:text-white transition-all duration-200">
          RSVP
        </button>
      </div>
    </div>
  );
}
