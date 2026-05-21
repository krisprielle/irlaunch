import React from 'react';

type BadgeVariant = 'confirmed' | 'pending' | 'active' | 'draft' | 'closed' | 'match';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  confirmed: 'bg-[#1C3A2A]/10 text-[#1C3A2A] border border-[#1C3A2A]/20',
  pending: 'bg-[#C4A882]/20 text-[#8B6E45] border border-[#C4A882]/30',
  active: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  draft: 'bg-gray-100 text-gray-600 border border-gray-200',
  closed: 'bg-red-50 text-red-600 border border-red-200',
  match: 'bg-[#1C3A2A] text-white border border-[#1C3A2A]',
};

export default function Badge({
  variant = 'active',
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
