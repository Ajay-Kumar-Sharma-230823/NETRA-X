import { 
  Brain, 
  TrendingUp, 
  Activity, 
  Zap, 
  Target,
  Eye,
  Cpu,
  BarChart3,
  AlertTriangle,
  Info,
  ChevronRight
} from 'lucide-react';
import { CommandLayout } from '@/components/layout/CommandLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const predictions = [
  {
    id: '1',
    title: 'Civil Unrest Probability - Delhi NCR',
    confidence: 87,
    timeframe: '24-48 hours',
    factors: ['Social media sentiment spike', 'Historical pattern match', 'Upcoming political event'],
    recommendation: 'Increase patrol units in sensitive areas'
  },
  {
    id: '2',
    title: 'Border Infiltration Risk - Punjab Sector',
    confidence: 72,
    timeframe: '72 hours',
    factors: ['Unusual communication patterns', 'Weather conditions favorable', 'Previous incident correlation'],
    recommendation: 'Enhanced surveillance on border checkpoints'
  },
  {
    id: '3',
    title: 'Cyber Attack Vector - Financial Sector',
    confidence: 65,
    timeframe: '1 week',
    factors: ['Dark web chatter analysis', 'Similar attack patterns globally', 'Vulnerability window'],
    recommendation: 'Issue advisory to banking sector'
  },
];

const patterns = [
  { label: 'Communication Anomalies', value: 234, trend: 'up', change: '+12%' },
  { label: 'Movement Patterns', value: 156, trend: 'down', change: '-5%' },
  { label: 'Financial Transactions', value: 89, trend: 'up', change: '+23%' },
  { label: 'Network Intrusions', value: 45, trend: 'stable', change: '0%' },
];

export default function Intelligence() {
  return (
    <CommandLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
              <div className="relative p-3 bg-primary/10 rounded-xl border border-primary/30">
                <Brain className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-wide">AI Threat Intelligence Engine</h1>
              <p className="text-sm text-muted-foreground">
                NETRA-AI v3.2 • Processing 1.2M data points/second
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-success/10 border border-success/30 rounded-lg">
              <Cpu className="h-4 w-4 text-success animate-pulse" />
              <span className="text-sm font-semibold text-success">AI ONLINE</span>
            </div>
            <Button variant="command">
              Run Full Analysis
            </Button>
          </div>
        </div>

        {/* AI Status Panel */}
        <div className="glass-panel p-4">
          <div className="grid grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold font-display text-primary">98.7%</div>
              <div className="text-xs text-muted-foreground">Model Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-display">1.2M</div>
              <div className="text-xs text-muted-foreground">Data Points/sec</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-display text-warning">847</div>
              <div className="text-xs text-muted-foreground">Active Monitors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-display text-success">23</div>
              <div className="text-xs text-muted-foreground">Threats Prevented</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-display">&lt;50ms</div>
              <div className="text-xs text-muted-foreground">Response Time</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Predictive Analysis */}
          <div className="col-span-8">
            <div className="glass-panel-elevated h-full">
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h2 className="font-display text-lg font-semibold">Predictive Threat Analysis</h2>
                </div>
                <span className="text-xs text-muted-foreground font-mono">Last updated: 2 min ago</span>
              </div>
              
              <div className="p-4 space-y-4">
                {predictions.map((pred, index) => (
                  <div
                    key={pred.id}
                    className={cn(
                      "p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-all cursor-pointer group",
                      "bg-gradient-to-r from-card/50 to-transparent",
                      "animate-fade-in-up"
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                          {pred.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Activity className="h-3 w-3" />
                          Timeframe: {pred.timeframe}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={cn(
                          "text-2xl font-bold font-display",
                          pred.confidence >= 80 && "text-destructive",
                          pred.confidence >= 60 && pred.confidence < 80 && "text-warning",
                          pred.confidence < 60 && "text-muted-foreground"
                        )}>
                          {pred.confidence}%
                        </div>
                        <div className="text-[10px] text-muted-foreground">CONFIDENCE</div>
                      </div>
                    </div>

                    {/* Confidence Bar */}
                    <div className="mb-3">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all",
                            pred.confidence >= 80 && "bg-destructive",
                            pred.confidence >= 60 && pred.confidence < 80 && "bg-warning",
                            pred.confidence < 60 && "bg-muted-foreground"
                          )}
                          style={{ width: `${pred.confidence}%` }}
                        />
                      </div>
                    </div>

                    {/* Contributing Factors */}
                    <div className="mb-3">
                      <div className="text-xs text-muted-foreground mb-2">Contributing Factors:</div>
                      <div className="flex flex-wrap gap-2">
                        {pred.factors.map((factor, i) => (
                          <span key={i} className="px-2 py-1 bg-muted/50 rounded text-xs">
                            {factor}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Recommendation */}
                    <div className="flex items-center gap-2 p-2 bg-primary/10 rounded border border-primary/30">
                      <Info className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-xs text-primary">{pred.recommendation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pattern Recognition */}
          <div className="col-span-4">
            <div className="glass-panel-elevated h-full">
              <div className="p-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-primary" />
                  <h2 className="font-display text-lg font-semibold">Pattern Recognition</h2>
                </div>
              </div>
              
              <div className="p-4 space-y-4">
                {patterns.map((pattern, index) => (
                  <div
                    key={pattern.label}
                    className={cn(
                      "p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-all",
                      "animate-fade-in-up"
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{pattern.label}</span>
                      <span className={cn(
                        "text-xs font-semibold",
                        pattern.trend === 'up' && "text-destructive",
                        pattern.trend === 'down' && "text-success",
                        pattern.trend === 'stable' && "text-muted-foreground"
                      )}>
                        {pattern.change}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(pattern.value / 300) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-mono font-bold">{pattern.value}</span>
                    </div>
                  </div>
                ))}

                <Button variant="outline" className="w-full mt-4">
                  View Full Analysis
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Explainable AI Section */}
        <div className="glass-panel-elevated">
          <div className="p-4 border-b border-border/50">
            <div className="flex items-center gap-3">
              <Eye className="h-5 w-5 text-primary" />
              <h2 className="font-display text-lg font-semibold">AI Decision Transparency</h2>
            </div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg border border-border/30">
                <div className="text-xs text-muted-foreground mb-2">Model Used</div>
                <div className="font-semibold">NETRA-Transformer v3.2</div>
                <div className="text-xs text-muted-foreground mt-1">Multi-modal threat detection</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg border border-border/30">
                <div className="text-xs text-muted-foreground mb-2">Data Sources</div>
                <div className="font-semibold">847 Active Feeds</div>
                <div className="text-xs text-muted-foreground mt-1">CCTV, Satellite, SIGINT, HUMINT</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg border border-border/30">
                <div className="text-xs text-muted-foreground mb-2">Validation Status</div>
                <div className="font-semibold text-success">Verified</div>
                <div className="text-xs text-muted-foreground mt-1">Cross-validated with human analysts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CommandLayout>
  );
}
