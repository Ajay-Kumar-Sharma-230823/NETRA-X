import { useState } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  User, 
  ChevronRight,
  Filter,
  Search,
  Plus,
  CheckCircle2,
  XCircle,
  Timer,
  Users,
  ArrowUpRight
} from 'lucide-react';
import { CommandLayout } from '@/components/layout/CommandLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Incident {
  id: string;
  title: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'reported' | 'investigating' | 'responding' | 'contained' | 'resolved';
  location: string;
  region: string;
  reportedAt: string;
  assignedTo: string;
  slaTime: string;
  slaStatus: 'on-track' | 'warning' | 'breached';
  responders: number;
}

const incidents: Incident[] = [
  {
    id: 'INC-2024-0847',
    title: 'Unidentified drone near Parliament',
    type: 'Security Breach',
    severity: 'critical',
    status: 'responding',
    location: 'Parliament House, New Delhi',
    region: 'Delhi NCR',
    reportedAt: '14:32 IST',
    assignedTo: 'CISF Alpha Unit',
    slaTime: '15 min',
    slaStatus: 'on-track',
    responders: 12
  },
  {
    id: 'INC-2024-0846',
    title: 'Suspicious vehicle on NH-44',
    type: 'Border Security',
    severity: 'high',
    status: 'investigating',
    location: 'Jammu Highway, Sector 7',
    region: 'J&K',
    reportedAt: '14:15 IST',
    assignedTo: 'Army Northern Command',
    slaTime: '30 min',
    slaStatus: 'warning',
    responders: 8
  },
  {
    id: 'INC-2024-0845',
    title: 'Cyber intrusion attempt on DRDO network',
    type: 'Cyber Attack',
    severity: 'high',
    status: 'contained',
    location: 'DRDO HQ, Bengaluru',
    region: 'Karnataka',
    reportedAt: '13:45 IST',
    assignedTo: 'Cyber Command',
    slaTime: '60 min',
    slaStatus: 'on-track',
    responders: 5
  },
  {
    id: 'INC-2024-0844',
    title: 'Large gathering at protest site',
    type: 'Civil Unrest',
    severity: 'medium',
    status: 'investigating',
    location: 'Azad Maidan, Mumbai',
    region: 'Maharashtra',
    reportedAt: '13:20 IST',
    assignedTo: 'Mumbai Police',
    slaTime: '45 min',
    slaStatus: 'on-track',
    responders: 24
  },
  {
    id: 'INC-2024-0843',
    title: 'Flood emergency in coastal area',
    type: 'Natural Disaster',
    severity: 'high',
    status: 'responding',
    location: 'Coastal Odisha',
    region: 'Odisha',
    reportedAt: '12:00 IST',
    assignedTo: 'NDRF Team 4',
    slaTime: '120 min',
    slaStatus: 'on-track',
    responders: 45
  },
  {
    id: 'INC-2024-0842',
    title: 'Routine patrol anomaly detected',
    type: 'Surveillance',
    severity: 'low',
    status: 'resolved',
    location: 'Chennai Port',
    region: 'Tamil Nadu',
    reportedAt: '11:30 IST',
    assignedTo: 'Coast Guard',
    slaTime: 'N/A',
    slaStatus: 'on-track',
    responders: 3
  },
];

const severityConfig = {
  critical: { badge: 'threat-critical', color: 'text-destructive' },
  high: { badge: 'threat-high', color: 'text-orange-400' },
  medium: { badge: 'threat-watch', color: 'text-warning' },
  low: { badge: 'threat-normal', color: 'text-success' },
};

const statusConfig = {
  reported: { color: 'bg-muted-foreground', label: 'Reported' },
  investigating: { color: 'bg-secondary', label: 'Investigating' },
  responding: { color: 'bg-warning', label: 'Responding' },
  contained: { color: 'bg-primary', label: 'Contained' },
  resolved: { color: 'bg-success', label: 'Resolved' },
};

export default function Incidents() {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  const stats = {
    active: incidents.filter(i => !['resolved', 'contained'].includes(i.status)).length,
    critical: incidents.filter(i => i.severity === 'critical').length,
    responding: incidents.filter(i => i.status === 'responding').length,
    resolved: incidents.filter(i => i.status === 'resolved').length,
  };

  return (
    <CommandLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-wide">Incident Command Center</h1>
            <p className="text-sm text-muted-foreground">
              Active incident management and emergency response coordination
            </p>
          </div>
          <Button variant="command">
            <Plus className="h-4 w-4 mr-2" />
            Report Incident
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="glass-panel p-4 border-l-2 border-l-warning">
            <div className="text-2xl font-bold font-display">{stats.active}</div>
            <div className="text-xs text-muted-foreground">Active Incidents</div>
          </div>
          <div className="glass-panel p-4 border-l-2 border-l-destructive">
            <div className="text-2xl font-bold font-display text-destructive">{stats.critical}</div>
            <div className="text-xs text-muted-foreground">Critical Priority</div>
          </div>
          <div className="glass-panel p-4 border-l-2 border-l-primary">
            <div className="text-2xl font-bold font-display">{stats.responding}</div>
            <div className="text-xs text-muted-foreground">Units Responding</div>
          </div>
          <div className="glass-panel p-4 border-l-2 border-l-success">
            <div className="text-2xl font-bold font-display text-success">{stats.resolved}</div>
            <div className="text-xs text-muted-foreground">Resolved Today</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search incidents..."
                className="w-80 h-10 pl-10 pr-4 bg-muted/30 border border-border/50 rounded-md text-sm focus:outline-none focus:border-primary/50"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="h-10 px-4 bg-muted/30 border border-border/50 rounded-md text-sm focus:outline-none focus:border-primary/50"
            >
              <option value="all">All Status</option>
              <option value="reported">Reported</option>
              <option value="investigating">Investigating</option>
              <option value="responding">Responding</option>
              <option value="contained">Contained</option>
              <option value="resolved">Resolved</option>
            </select>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="h-10 px-4 bg-muted/30 border border-border/50 rounded-md text-sm focus:outline-none focus:border-primary/50"
            >
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Incidents List */}
        <div className="glass-panel-elevated">
          <div className="overflow-hidden">
            {incidents.map((incident, index) => {
              const severity = severityConfig[incident.severity];
              const status = statusConfig[incident.status];
              
              return (
                <div
                  key={incident.id}
                  className={cn(
                    "p-4 border-b border-border/30 hover:bg-muted/30 transition-colors cursor-pointer group",
                    "animate-fade-in-up"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    {/* Severity Indicator */}
                    <div className={cn(
                      "w-1 h-16 rounded-full",
                      incident.severity === 'critical' && 'bg-destructive',
                      incident.severity === 'high' && 'bg-orange-500',
                      incident.severity === 'medium' && 'bg-warning',
                      incident.severity === 'low' && 'bg-success'
                    )} />

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs text-muted-foreground">{incident.id}</span>
                            <span className={cn("threat-badge", severity.badge)}>
                              {incident.severity}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
                              {incident.type}
                            </span>
                          </div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {incident.title}
                          </h3>
                        </div>
                        
                        {/* Status */}
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1",
                            incident.status === 'resolved' && 'bg-success/20 text-success',
                            incident.status === 'contained' && 'bg-primary/20 text-primary',
                            incident.status === 'responding' && 'bg-warning/20 text-warning',
                            incident.status === 'investigating' && 'bg-secondary/20 text-secondary',
                            incident.status === 'reported' && 'bg-muted text-muted-foreground'
                          )}>
                            <span className={cn("w-1.5 h-1.5 rounded-full", status.color)} />
                            {status.label}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span className="truncate max-w-[200px]">{incident.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {incident.reportedAt}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {incident.assignedTo}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {incident.responders} responders
                        </div>
                      </div>

                      {/* SLA Timer */}
                      {incident.status !== 'resolved' && (
                        <div className="mt-3 flex items-center gap-2">
                          <Timer className={cn(
                            "h-4 w-4",
                            incident.slaStatus === 'on-track' && 'text-success',
                            incident.slaStatus === 'warning' && 'text-warning',
                            incident.slaStatus === 'breached' && 'text-destructive'
                          )} />
                          <span className={cn(
                            "text-xs font-mono",
                            incident.slaStatus === 'on-track' && 'text-success',
                            incident.slaStatus === 'warning' && 'text-warning',
                            incident.slaStatus === 'breached' && 'text-destructive'
                          )}>
                            SLA: {incident.slaTime} remaining
                          </span>
                          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden max-w-[200px]">
                            <div 
                              className={cn(
                                "h-full rounded-full",
                                incident.slaStatus === 'on-track' && 'bg-success',
                                incident.slaStatus === 'warning' && 'bg-warning',
                                incident.slaStatus === 'breached' && 'bg-destructive'
                              )}
                              style={{ width: incident.slaStatus === 'on-track' ? '30%' : incident.slaStatus === 'warning' ? '70%' : '100%' }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action */}
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </CommandLayout>
  );
}
