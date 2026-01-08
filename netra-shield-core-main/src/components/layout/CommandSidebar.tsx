import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Shield, 
  LayoutDashboard, 
  Video, 
  Brain, 
  AlertTriangle, 
  Users, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Radio,
  MapPin,
  Fingerprint,
  Satellite
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigationItems = [
  { 
    section: 'COMMAND',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { name: 'Threat Map', href: '/threat-map', icon: MapPin },
    ]
  },
  {
    section: 'OPERATIONS',
    items: [
      { name: 'Surveillance', href: '/surveillance', icon: Video },
      { name: 'AI Intelligence', href: '/intelligence', icon: Brain },
      { name: 'Incidents', href: '/incidents', icon: AlertTriangle },
    ]
  },
  {
    section: 'COORDINATION',
    items: [
      { name: 'Agencies', href: '/agencies', icon: Users },
      { name: 'Field Units', href: '/field-units', icon: Radio },
    ]
  },
  {
    section: 'ANALYSIS',
    items: [
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
      { name: 'Satellite', href: '/satellite', icon: Satellite },
    ]
  },
  {
    section: 'SYSTEM',
    items: [
      { name: 'Access Control', href: '/access', icon: Fingerprint },
      { name: 'Configuration', href: '/settings', icon: Settings },
    ]
  },
];

export function CommandSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border z-50 transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Shield className="h-8 w-8 text-primary" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in-up">
              <h1 className="font-display text-xl font-bold text-foreground tracking-wider">
                NETRA-X
              </h1>
              <p className="text-[10px] text-muted-foreground tracking-widest">
                NATIONAL COMMAND
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {navigationItems.map((group) => (
          <div key={group.section} className="mb-6">
            {!collapsed && (
              <h2 className="px-3 mb-2 text-[10px] font-semibold text-muted-foreground tracking-widest">
                {group.section}
              </h2>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.name}>
                    <NavLink
                      to={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200",
                        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        isActive && "bg-primary/10 text-primary border-l-2 border-primary",
                        !isActive && "text-sidebar-foreground",
                        collapsed && "justify-center px-0"
                      )}
                      title={collapsed ? item.name : undefined}
                    >
                      <item.icon className={cn(
                        "h-5 w-5 shrink-0",
                        isActive && "text-primary"
                      )} />
                      {!collapsed && <span>{item.name}</span>}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* System Status */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="glass-panel p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">System Status</span>
              <span className="status-dot status-active" />
            </div>
            <div className="text-xs font-mono text-primary">
              ALL SYSTEMS NOMINAL
            </div>
          </div>
        </div>
      )}

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>
    </aside>
  );
}
