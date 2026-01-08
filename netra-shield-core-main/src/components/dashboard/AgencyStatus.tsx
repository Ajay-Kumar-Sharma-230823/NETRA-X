import { Building2, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Agency {
  id: string;
  name: string;
  code: string;
  status: 'active' | 'standby' | 'engaged' | 'offline';
  personnel: number;
  responseTime: string;
}

const agencies: Agency[] = [
  { id: '1', name: 'Central Armed Police Forces', code: 'CAPF', status: 'active', personnel: 15420, responseTime: '< 5 min' },
  { id: '2', name: 'National Disaster Response Force', code: 'NDRF', status: 'engaged', personnel: 2840, responseTime: '< 15 min' },
  { id: '3', name: 'Intelligence Bureau', code: 'IB', status: 'active', personnel: 890, responseTime: 'Immediate' },
  { id: '4', name: 'Research & Analysis Wing', code: 'RAW', status: 'active', personnel: 450, responseTime: 'Classified' },
  { id: '5', name: 'Border Security Force', code: 'BSF', status: 'active', personnel: 8920, responseTime: '< 10 min' },
  { id: '6', name: 'Coast Guard', code: 'ICG', status: 'standby', personnel: 1240, responseTime: '< 20 min' },
];

const statusConfig = {
  active: { dot: 'status-active', text: 'text-success', label: 'ACTIVE' },
  standby: { dot: 'status-primary', text: 'text-primary', label: 'STANDBY' },
  engaged: { dot: 'status-warning', text: 'text-warning', label: 'ENGAGED' },
  offline: { dot: 'status-critical', text: 'text-destructive', label: 'OFFLINE' },
};

export function AgencyStatus() {
  return (
    <div className="glass-panel-elevated">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Building2 className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-semibold tracking-wide">Agency Status</h2>
        </div>
        <span className="text-xs text-success font-mono flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" />
          ALL CONNECTED
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/30">
              <th className="text-left text-[10px] text-muted-foreground font-semibold uppercase tracking-wider p-3">Agency</th>
              <th className="text-left text-[10px] text-muted-foreground font-semibold uppercase tracking-wider p-3">Status</th>
              <th className="text-right text-[10px] text-muted-foreground font-semibold uppercase tracking-wider p-3">Personnel</th>
              <th className="text-right text-[10px] text-muted-foreground font-semibold uppercase tracking-wider p-3">Response</th>
            </tr>
          </thead>
          <tbody>
            {agencies.map((agency, index) => {
              const config = statusConfig[agency.status];
              return (
                <tr 
                  key={agency.id}
                  className={cn(
                    "border-b border-border/20 hover:bg-muted/30 transition-colors",
                    "animate-fade-in-up"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="p-3">
                    <div>
                      <div className="font-medium text-sm">{agency.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">{agency.code}</div>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <span className={cn("status-dot", config.dot)} />
                      <span className={cn("text-xs font-semibold", config.text)}>
                        {config.label}
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <span className="font-mono text-sm">{agency.personnel.toLocaleString()}</span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {agency.responseTime}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
