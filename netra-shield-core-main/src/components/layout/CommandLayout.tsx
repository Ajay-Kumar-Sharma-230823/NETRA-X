import { ReactNode } from 'react';
import { CommandSidebar } from './CommandSidebar';
import { CommandHeader } from './CommandHeader';

interface CommandLayoutProps {
  children: ReactNode;
}

export function CommandLayout({ children }: CommandLayoutProps) {
  return (
    <div className="min-h-screen bg-background tactical-grid">
      <CommandSidebar />
      <div className="ml-64 flex flex-col min-h-screen">
        <CommandHeader />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
      {/* Scanline overlay */}
      <div className="scanline" />
    </div>
  );
}
