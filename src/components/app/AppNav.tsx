'use client';

import React, { useState } from 'react';
import { LayoutDashboard, Compass, Tag, CalendarPlus, Bell, ChevronDown, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Dashboard', href: '/(app)/dashboard', icon: LayoutDashboard },
  { label: 'Discover', href: '/(app)/discover', icon: Compass },
  { label: 'Brands', href: '/(app)/brands', icon: Tag },
];

export default function AppNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#F0EDE8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="font-display text-2xl font-semibold text-[#1C3A2A]">
            Cove
          </a>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-[#4A4A4A] hover:text-[#1C3A2A] hover:bg-[#F9F5F0] transition-all"
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/(app)/events/new"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#1C3A2A] text-white hover:bg-[#2A5440] transition-colors"
            >
              <CalendarPlus size={15} />
              Create event
            </a>
            <button className="p-2 rounded-full hover:bg-[#F9F5F0] text-[#4A4A4A] transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C4A882] rounded-full" />
            </button>
            <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-[#F9F5F0] transition-colors">
              <div className="w-7 h-7 rounded-full bg-[#1C3A2A] flex items-center justify-center text-white text-xs font-semibold">
                JL
              </div>
              <span className="text-sm font-medium text-[#2C2C2C]">Jamie</span>
              <ChevronDown size={14} className="text-[#4A4A4A]" />
            </button>
          </div>

          {/* Mobile */}
          <button
            className="md:hidden p-2 text-[#2C2C2C]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#F0EDE8] px-6 py-4 flex flex-col gap-2">
          {navLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#4A4A4A] hover:bg-[#F9F5F0]"
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
          <a
            href="/(app)/events/new"
            className="flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium bg-[#1C3A2A] text-white justify-center mt-2"
          >
            <CalendarPlus size={15} />
            Create event
          </a>
        </div>
      )}
    </nav>
  );
}
