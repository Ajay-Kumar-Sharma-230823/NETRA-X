import { useState, useEffect } from 'react';
import { Bell, Search, Shield, User, Radio, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function CommandHeader() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alertCount] = useState(7);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { 
      weekday: 'short',
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <header className="h-16 bg-card/50 backdrop-blur-xl border-b border-border/50 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left Section - Search */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search intelligence, incidents, units..."
            className="w-80 h-10 pl-10 pr-4 bg-muted/50 border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Center - Alert Ticker */}
      <div className="flex-1 max-w-2xl mx-8">
        <div className="glass-panel px-4 py-2 flex items-center gap-3">
          <AlertTriangle className="h-4 w-4 text-warning shrink-0 animate-pulse" />
          <div className="overflow-hidden flex-1">
            <div className="animate-ticker whitespace-nowrap text-sm">
              <span className="text-warning font-medium">ALERT:</span>
              <span className="text-muted-foreground ml-2">Suspicious activity detected in Sector 7, Delhi NCR</span>
              <span className="text-muted-foreground mx-4">•</span>
              <span className="text-primary font-medium">INFO:</span>
              <span className="text-muted-foreground ml-2">NDRF units deployed to Maharashtra flood zones</span>
              <span className="text-muted-foreground mx-4">•</span>
              <span className="text-success font-medium">UPDATE:</span>
              <span className="text-muted-foreground ml-2">Border surveillance systems upgraded in Rajasthan sector</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Live Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/30 rounded-md">
          <Radio className="h-3 w-3 text-success animate-pulse" />
          <span className="text-xs font-semibold text-success">LIVE</span>
        </div>

        {/* Time Display */}
        <div className="text-right">
          <div className="font-mono text-lg text-primary glow-text-cyan">
            {formatTime(currentTime)}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {formatDate(currentTime)} IST
          </div>
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {alertCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              {alertCount}
            </span>
          )}
        </Button>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <div className="text-sm font-medium">Director Singh</div>
            <div className="text-[10px] text-muted-foreground">PMO Command</div>
          </div>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card" />
          </div>
        </div>
      </div>
    </header>
  );
}
