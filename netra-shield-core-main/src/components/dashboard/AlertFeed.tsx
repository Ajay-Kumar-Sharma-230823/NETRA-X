import { AlertTriangle, Clock, MapPin, User, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Alert {
  id: string;
  type: 'critical' | 'high' | 'medium' | 'info';
  title: string;
  location: string;
  time: string;
  assignee?: string;
  source: string;
}

const alerts: Alert[] = [
  {
    id: '1',
    type: 'critical',
    title: 'Unauthorized drone detected near Parliament',
    location: 'New Delhi, Central Zone',
    time: '2 min ago',
    assignee: 'CISF Alpha Unit',
    source: 'AI Detection'
  },
  {
    id: '2',
    type: 'high',
    title: 'Suspicious vehicle movement on NH-44',
    location: 'Jammu & Kashmir, Border',
    time: '8 min ago',
    assignee: 'Army Northern Command',
    source: 'Satellite'
  },
  {
    id: '3',
    type: 'medium',
    title: 'Crowd gathering detected at protest site',
    location: 'Mumbai, Western Suburb',
    time: '15 min ago',
    source: 'CCTV Network'
  },
  {
    id: '4',
    type: 'info',
    title: 'Routine patrol check-in successful',
    location: 'Chennai, Coast Guard',
    time: '22 min ago',
    source: 'Field Report'
  },
  {
    id: '5',
    type: 'high',
    title: 'Cyber intrusion attempt blocked',
    location: 'DRDO Network, Bengaluru',
    time: '35 min ago',
    assignee: 'Cyber Command',
    source: 'Security System'
  },
];

const typeConfig = {
  critical: { 
    badge: 'threat-critical', 
    dot: 'status-critical',
    border: 'border-l-destructive'
  },
  high: { 
    badge: 'threat-high', 
    dot: 'status-warning',
    border: 'border-l-orange-500'
  },
  medium: { 
    badge: 'threat-watch', 
    dot: 'status-primary',
    border: 'border-l-warning'
  },
  info: { 
    badge: 'threat-normal', 
    dot: 'status-active',
    border: 'border-l-success'
  },
};

export function AlertFeed() {
  return (
    <div className="glass-panel-elevated h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <h2 className="font-display text-lg font-semibold tracking-wide">Live Alert Feed</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="status-dot status-critical" />
          <span className="text-xs text-muted-foreground">{alerts.length} Active</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {alerts.map((alert, index) => {
          const config = typeConfig[alert.type];
          return (
            <div
              key={alert.id}
              className={cn(
                "p-4 border-b border-border/30 border-l-2 hover:bg-muted/30 transition-colors cursor-pointer group",
                config.border,
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-2">
                <span className={cn("threat-badge", config.badge)}>
                  {alert.type}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {alert.time}
                </div>
              </div>
              
              <h3 className="font-medium text-sm mb-2 group-hover:text-primary transition-colors">
                {alert.title}
              </h3>
              
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {alert.location}
                </div>
                {alert.assignee && (
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {alert.assignee}
                  </div>
                )}
              </div>
              
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground font-mono">
                  SRC: {alert.source}
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 border-t border-border/50">
        <button className="w-full btn-command text-xs py-2">
          View All Alerts
        </button>
      </div>
    </div>
  );
}
