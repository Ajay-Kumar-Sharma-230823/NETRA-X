import { useState } from 'react';
import { MapPin, AlertTriangle, Shield, Eye, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThreatZone {
  id: string;
  name: string;
  state: string;
  level: 'critical' | 'high' | 'watch' | 'normal';
  incidents: number;
  x: number;
  y: number;
}

const threatZones: ThreatZone[] = [
  { id: '1', name: 'Delhi NCR', state: 'Delhi', level: 'critical', incidents: 12, x: 52, y: 28 },
  { id: '2', name: 'Mumbai Metro', state: 'Maharashtra', level: 'high', incidents: 8, x: 35, y: 55 },
  { id: '3', name: 'Kashmir Valley', state: 'J&K', level: 'critical', incidents: 15, x: 45, y: 12 },
  { id: '4', name: 'Bengaluru', state: 'Karnataka', level: 'watch', incidents: 3, x: 42, y: 72 },
  { id: '5', name: 'Kolkata', state: 'West Bengal', level: 'watch', incidents: 5, x: 75, y: 42 },
  { id: '6', name: 'Chennai', state: 'Tamil Nadu', level: 'normal', incidents: 2, x: 48, y: 78 },
  { id: '7', name: 'Hyderabad', state: 'Telangana', level: 'normal', incidents: 1, x: 45, y: 60 },
  { id: '8', name: 'Punjab Border', state: 'Punjab', level: 'high', incidents: 7, x: 42, y: 18 },
  { id: '9', name: 'Northeast', state: 'Assam', level: 'watch', incidents: 4, x: 88, y: 35 },
  { id: '10', name: 'Gujarat Coast', state: 'Gujarat', level: 'watch', incidents: 3, x: 25, y: 42 },
];

const levelConfig = {
  critical: { color: 'bg-destructive', ring: 'ring-destructive', text: 'text-destructive', pulse: true },
  high: { color: 'bg-orange-500', ring: 'ring-orange-500', text: 'text-orange-400', pulse: true },
  watch: { color: 'bg-warning', ring: 'ring-warning', text: 'text-warning', pulse: false },
  normal: { color: 'bg-success', ring: 'ring-success', text: 'text-success', pulse: false },
};

export function ThreatMap() {
  const [selectedZone, setSelectedZone] = useState<ThreatZone | null>(null);
  const [mapView, setMapView] = useState<'threat' | 'surveillance' | 'units'>('threat');

  return (
    <div className="glass-panel-elevated h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MapPin className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-semibold tracking-wide">National Threat Overview</h2>
        </div>
        <div className="flex items-center gap-2">
          {(['threat', 'surveillance', 'units'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setMapView(view)}
              className={cn(
                "px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-all",
                mapView === view 
                  ? "bg-primary/20 text-primary border border-primary/50" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {view}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative p-4">
        {/* India Map SVG Background */}
        <div className="absolute inset-4 rounded-lg overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5 border border-border/30">
          {/* Simplified India outline */}
          <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
            <path
              d="M45 5 L55 5 L60 15 L58 25 L52 28 L55 35 L50 40 L55 45 L52 55 L48 60 L50 70 L45 80 L48 90 L40 95 L35 85 L30 75 L25 65 L28 55 L32 45 L28 35 L35 25 L40 15 Z"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="0.5"
            />
            {/* Grid lines */}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 10}
                x2="100"
                y2={i * 10}
                stroke="hsl(var(--primary))"
                strokeWidth="0.1"
                opacity="0.3"
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 10}
                y1="0"
                x2={i * 10}
                y2="100"
                stroke="hsl(var(--primary))"
                strokeWidth="0.1"
                opacity="0.3"
              />
            ))}
          </svg>

          {/* Threat Markers */}
          {threatZones.map((zone) => {
            const config = levelConfig[zone.level];
            return (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                className={cn(
                  "absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-125 z-10",
                  selectedZone?.id === zone.id && "scale-125"
                )}
                style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
              >
                <div className="relative">
                  {/* Pulse ring for critical/high */}
                  {config.pulse && (
                    <div className={cn(
                      "absolute inset-0 rounded-full animate-ping",
                      config.color,
                      "opacity-50"
                    )} style={{ width: '24px', height: '24px', margin: '-4px' }} />
                  )}
                  {/* Main marker */}
                  <div className={cn(
                    "w-4 h-4 rounded-full ring-2",
                    config.color,
                    config.ring,
                    "shadow-lg"
                  )} style={{ boxShadow: `0 0 20px currentColor` }} />
                </div>
              </button>
            );
          })}

          {/* Radar sweep effect */}
          <div className="absolute left-1/2 top-1/2 w-64 h-64 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="w-full h-full rounded-full border border-primary/20 animate-radar origin-center"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, hsl(var(--primary) / 0.1) 30deg, transparent 60deg)'
              }}
            />
          </div>
        </div>

        {/* Selected Zone Info Panel */}
        {selectedZone && (
          <div className="absolute right-8 top-8 w-64 glass-panel p-4 animate-fade-in-up">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg font-semibold">{selectedZone.name}</h3>
              <span className={cn("threat-badge", `threat-${selectedZone.level}`)}>
                {selectedZone.level}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">State</span>
                <span className="font-medium">{selectedZone.state}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Incidents</span>
                <span className={cn("font-mono font-bold", levelConfig[selectedZone.level].text)}>
                  {selectedZone.incidents}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Surveillance</span>
                <span className="text-success font-medium">Active</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 btn-command text-xs py-2">
                <Eye className="h-3 w-3 mr-1" /> View
              </button>
              <button className="flex-1 btn-emergency text-xs py-2">
                <Zap className="h-3 w-3 mr-1" /> Alert
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="p-4 border-t border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {Object.entries(levelConfig).map(([level, config]) => (
            <div key={level} className="flex items-center gap-2">
              <div className={cn("w-3 h-3 rounded-full", config.color)} />
              <span className="text-xs text-muted-foreground capitalize">{level}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {threatZones.length} ACTIVE ZONES • LAST UPDATE: {new Date().toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
