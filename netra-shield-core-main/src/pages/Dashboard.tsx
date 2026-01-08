import { 
  AlertTriangle, 
  Shield, 
  Video, 
  Users, 
  TrendingUp,
  Radio,
  Activity,
  Target
} from 'lucide-react';
import { CommandLayout } from '@/components/layout/CommandLayout';
import { ThreatMap } from '@/components/dashboard/ThreatMap';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { AlertFeed } from '@/components/dashboard/AlertFeed';
import { SurveillancePreview } from '@/components/dashboard/SurveillancePreview';
import { AIInsightsPanel } from '@/components/dashboard/AIInsightsPanel';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { AgencyStatus } from '@/components/dashboard/AgencyStatus';

export default function Dashboard() {
  return (
    <CommandLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-wide text-foreground">
              National Command Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time threat assessment and operational overview
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-success/10 border border-success/30 rounded-lg">
              <Activity className="h-4 w-4 text-success animate-pulse" />
              <span className="text-sm font-semibold text-success">DEFCON 4</span>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">THREAT LEVEL</div>
              <div className="text-lg font-bold text-warning">ELEVATED</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            title="Active Threats"
            value="23"
            change="+3 today"
            changeType="negative"
            icon={AlertTriangle}
            variant="critical"
            subtitle="Across 8 states"
          />
          <MetricCard
            title="Active Incidents"
            value="147"
            change="-12%"
            changeType="positive"
            icon={Target}
            subtitle="Under investigation"
          />
          <MetricCard
            title="Surveillance Feeds"
            value="12,847"
            change="99.2% online"
            changeType="positive"
            icon={Video}
            variant="success"
            subtitle="Live streams"
          />
          <MetricCard
            title="Field Units"
            value="4,892"
            change="All connected"
            changeType="positive"
            icon={Radio}
            subtitle="Deployed personnel"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Threat Map - Takes 8 columns */}
          <div className="col-span-12 lg:col-span-8 h-[500px]">
            <ThreatMap />
          </div>

          {/* Alert Feed - Takes 4 columns */}
          <div className="col-span-12 lg:col-span-4 h-[500px]">
            <AlertFeed />
          </div>

          {/* Surveillance Preview - 6 columns */}
          <div className="col-span-12 lg:col-span-6 h-[400px]">
            <SurveillancePreview />
          </div>

          {/* AI Insights - 6 columns */}
          <div className="col-span-12 lg:col-span-6 h-[400px]">
            <AIInsightsPanel />
          </div>

          {/* Agency Status - Full width */}
          <div className="col-span-12">
            <AgencyStatus />
          </div>
        </div>
      </div>
    </CommandLayout>
  );
}
