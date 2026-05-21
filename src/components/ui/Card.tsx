import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  imageSrc,
  imageAlt = '',
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-[#F0EDE8] transition-all duration-200 hover:shadow-md ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {imageSrc && (
        <div className="w-full h-48 overflow-hidden bg-[#DDD0BC]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
