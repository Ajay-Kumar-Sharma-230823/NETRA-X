import { 
  Siren, 
  Radio, 
  Shield, 
  AlertTriangle, 
  Send, 
  Lock,
  Zap,
  Phone
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ElementType;
  variant: 'command' | 'emergency' | 'outline' | 'success' | 'warning';
  description: string;
}

const actions: QuickAction[] = [
  {
    id: 'alert-all',
    label: 'NATIONAL ALERT',
    icon: Siren,
    variant: 'emergency',
    description: 'Broadcast to all agencies'
  },
  {
    id: 'lockdown',
    label: 'INITIATE LOCKDOWN',
    icon: Lock,
    variant: 'emergency',
    description: 'Sector containment protocol'
  },
  {
    id: 'deploy',
    label: 'RAPID DEPLOY',
    icon: Zap,
    variant: 'command',
    description: 'Deploy nearest units'
  },
  {
    id: 'broadcast',
    label: 'EMERGENCY BROADCAST',
    icon: Radio,
    variant: 'warning',
    description: 'Public alert system'
  },
  {
    id: 'hotline',
    label: 'COMMAND HOTLINE',
    icon: Phone,
    variant: 'command',
    description: 'Direct PMO line'
  },
  {
    id: 'intel-share',
    label: 'SHARE INTEL',
    icon: Send,
    variant: 'outline',
    description: 'Inter-agency sharing'
  },
];

export function QuickActions() {
  return (
    <div className="glass-panel p-4">
      <div className="flex items-center gap-3 mb-4">
        <Shield className="h-5 w-5 text-primary" />
        <h2 className="font-display text-lg font-semibold tracking-wide">Quick Actions</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Button
              key={action.id}
              variant={action.variant}
              className={cn(
                "h-auto flex-col py-4 px-3 gap-2",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Icon className="h-6 w-6" />
              <span className="text-[10px] font-bold tracking-wider leading-tight text-center">
                {action.label}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
