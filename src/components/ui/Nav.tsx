'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';

interface NavProps {
  variant?: 'light' | 'dark' | 'transparent';
}

export default function Nav({ variant = 'light' }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const textColor =
    variant === 'dark' ? 'text-white' : 'text-[#2C2C2C]';
  const logoColor =
    variant === 'dark' ? 'text-white' : 'text-[#1C3A2A]';
  const bg =
    variant === 'transparent'
      ? 'bg-transparent'
      : variant === 'dark'
      ? 'bg-[#1C3A2A]'
      : 'bg-[#F9F5F0]/95 backdrop-blur-sm border-b border-[#F0EDE8]';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${bg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className={`font-display text-2xl font-semibold tracking-wide ${logoColor}`}>
            IRLaunch
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/app/discover" className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor}`}>
              Discover
            </a>
            <a href="/app/brands" className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor}`}>
              For Brands
            </a>
            <a href="#how-it-works" className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor}`}>
              How it works
            </a>
            <a href="#pricing" className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor}`}>
              Pricing
            </a>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/app/dashboard"
              className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor}`}
            >
              Sign in
            </a>
            <Button variant="primary" size="sm" as="a" href="/app/dashboard">
              Get started
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 ${textColor}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F9F5F0] border-t border-[#F0EDE8] px-6 py-4 flex flex-col gap-4">
          <a href="/app/discover" className="text-sm font-medium text-[#2C2C2C] py-1">
            Discover
          </a>
          <a href="/app/brands" className="text-sm font-medium text-[#2C2C2C] py-1">
            For Brands
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-[#2C2C2C] py-1">
            How it works
          </a>
          <a href="#pricing" className="text-sm font-medium text-[#2C2C2C] py-1">
            Pricing
          </a>
          <div className="flex flex-col gap-2 pt-2 border-t border-[#F0EDE8]">
            <Button variant="secondary" size="sm" as="a" href="/app/dashboard" fullWidth>
              Sign in
            </Button>
            <Button variant="primary" size="sm" as="a" href="/app/dashboard" fullWidth>
              Get started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
