import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  variant?: 'default' | 'critical' | 'warning' | 'success';
  subtitle?: string;
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  changeType = 'neutral',
  icon: Icon,
  variant = 'default',
  subtitle
}: MetricCardProps) {
  const variantStyles = {
    default: 'metric-card',
    critical: 'metric-card metric-card-critical',
    warning: 'metric-card metric-card-warning',
    success: 'metric-card',
  };

  const iconStyles = {
    default: 'text-primary',
    critical: 'text-destructive',
    warning: 'text-warning',
    success: 'text-success',
  };

  return (
    <div className={cn(variantStyles[variant], "animate-fade-in-up")}>
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "p-2 rounded-lg",
          variant === 'default' && "bg-primary/10",
          variant === 'critical' && "bg-destructive/10",
          variant === 'warning' && "bg-warning/10",
          variant === 'success' && "bg-success/10",
        )}>
          <Icon className={cn("h-5 w-5", iconStyles[variant])} />
        </div>
        {change && (
          <span className={cn(
            "text-xs font-semibold px-2 py-1 rounded",
            changeType === 'positive' && "text-success bg-success/10",
            changeType === 'negative' && "text-destructive bg-destructive/10",
            changeType === 'neutral' && "text-muted-foreground bg-muted",
          )}>
            {change}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{title}</h3>
        <div className="font-display text-3xl font-bold tracking-tight">
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
