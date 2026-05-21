import React from 'react';
import { TrendingUp } from 'lucide-react';
import Button from '../ui/Button';

export interface BrandCardData {
  id: string;
  name: string;
  industry: string;
  budgetMin: number;
  budgetMax: number;
  fitScore: number;
  description: string;
  logoInitials: string;
  logoColor: string;
  tags: string[];
}

interface BrandCardProps {
  brand: BrandCardData;
  onRequest?: (id: string) => void;
}

export default function BrandCard({ brand, onRequest }: BrandCardProps) {
  const fitColor =
    brand.fitScore >= 90
      ? 'bg-[#1C3A2A] text-white'
      : brand.fitScore >= 75
      ? 'bg-[#1C3A2A]/10 text-[#1C3A2A]'
      : 'bg-[#C4A882]/20 text-[#8B6E45]';

  return (
    <div className="bg-white rounded-2xl border border-[#F0EDE8] p-6 hover:shadow-md transition-all duration-200 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {/* Logo placeholder */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ backgroundColor: brand.logoColor }}
          >
            {brand.logoInitials}
          </div>
          <div>
            <h3 className="font-semibold text-[#2C2C2C]">{brand.name}</h3>
            <p className="text-xs text-[#4A4A4A]">{brand.industry}</p>
          </div>
        </div>

        {/* Fit score */}
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${fitColor}`}>
          <TrendingUp size={11} />
          {brand.fitScore}% match
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-[#4A4A4A] leading-relaxed">{brand.description}</p>

      {/* Budget */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-[#4A4A4A]">Sponsorship budget</span>
        <span className="font-medium text-[#2C2C2C]">
          ${brand.budgetMin.toLocaleString()}–${brand.budgetMax.toLocaleString()}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {brand.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 bg-[#F9F5F0] text-[#4A4A4A] text-xs rounded-full border border-[#F0EDE8]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <Button
        variant="primary"
        size="sm"
        fullWidth
        onClick={() => onRequest?.(brand.id)}
      >
        Request partnership
      </Button>
    </div>
  );
}
