import React from 'react';
import AppNav from '../../components/app/AppNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9F5F0' }}>
      <AppNav />
      <div className="pt-16">{children}</div>
    </div>
  );
}
