import { Brain, TrendingUp, TrendingDown, Activity, Zap, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  id: string;
  type: 'prediction' | 'pattern' | 'anomaly' | 'recommendation';
  title: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  region: string;
}

const insights: Insight[] = [
  {
    id: '1',
    type: 'prediction',
    title: 'High probability of civil unrest in Delhi NCR within 48hrs',
    confidence: 87,
    impact: 'high',
    region: 'Delhi'
  },
  {
    id: '2',
    type: 'pattern',
    title: 'Unusual communication patterns detected on J&K border',
    confidence: 73,
    impact: 'high',
    region: 'J&K'
  },
  {
    id: '3',
    type: 'anomaly',
    title: 'Vehicle movement anomaly on eastern corridor',
    confidence: 65,
    impact: 'medium',
    region: 'Bengal'
  },
  {
    id: '4',
    type: 'recommendation',
    title: 'Recommend increased patrol in Mumbai financial district',
    confidence: 91,
    impact: 'medium',
    region: 'Mumbai'
  },
];

const typeConfig = {
  prediction: { icon: TrendingUp, color: 'text-secondary', bg: 'bg-secondary/10' },
  pattern: { icon: Activity, color: 'text-warning', bg: 'bg-warning/10' },
  anomaly: { icon: Zap, color: 'text-destructive', bg: 'bg-destructive/10' },
  recommendation: { icon: Brain, color: 'text-primary', bg: 'bg-primary/10' },
};

export function AIInsightsPanel() {
  return (
    <div className="glass-panel-elevated h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Brain className="h-5 w-5 text-primary" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          <h2 className="font-display text-lg font-semibold tracking-wide">AI Intelligence</h2>
        </div>
        <span className="text-xs text-primary font-mono">NETRA-AI v3.2</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {insights.map((insight, index) => {
          const config = typeConfig[insight.type];
          const Icon = config.icon;
          
          return (
            <div
              key={insight.id}
              className={cn(
                "p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-all cursor-pointer group",
                "bg-gradient-to-r from-card to-transparent",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", config.bg)}>
                  <Icon className={cn("h-4 w-4", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase font-semibold text-muted-foreground">
                      {insight.type}
                    </span>
                    <span className={cn(
                      "text-[10px] font-semibold px-2 py-0.5 rounded",
                      insight.impact === 'high' && "bg-destructive/20 text-destructive",
                      insight.impact === 'medium' && "bg-warning/20 text-warning",
                      insight.impact === 'low' && "bg-muted text-muted-foreground"
                    )}>
                      {insight.impact.toUpperCase()} IMPACT
                    </span>
                  </div>
                  
                  <p className="text-sm font-medium mb-2 group-hover:text-primary transition-colors">
                    {insight.title}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all",
                            insight.confidence >= 80 && "bg-primary",
                            insight.confidence >= 60 && insight.confidence < 80 && "bg-warning",
                            insight.confidence < 60 && "bg-muted-foreground"
                          )}
                          style={{ width: `${insight.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        {insight.confidence}%
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {insight.region}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Status Footer */}
      <div className="p-3 border-t border-border/50 bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground">Processing 1.2M data points/sec</span>
          </div>
          <button className="text-xs text-primary hover:underline">
            View Full Analysis →
          </button>
        </div>
      </div>
    </div>
  );
}
