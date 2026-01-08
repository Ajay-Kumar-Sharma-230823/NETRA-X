import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, Lock, User, Fingerprint, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('command');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    await new Promise(resolve => setTimeout(resolve, 1500));
    navigate('/dashboard');
  };

  const roles = [
    { id: 'command', label: 'National Command', clearance: 'L5' },
    { id: 'agency', label: 'Agency Control', clearance: 'L4' },
    { id: 'analyst', label: 'Intelligence Analyst', clearance: 'L3' },
    { id: 'field', label: 'Field Officer', clearance: 'L2' },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Animated Background - India Map Pattern */}
      <div className="absolute inset-0">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
        
        {/* Animated grid */}
        <div className="absolute inset-0 tactical-grid opacity-50" />
        
        {/* Animated dots representing cities */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full animate-pulse-glow"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.3 + Math.random() * 0.4
            }}
          />
        ))}

        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={i}
              x1={`${25 + Math.random() * 50}%`}
              y1={`${25 + Math.random() * 50}%`}
              x2={`${25 + Math.random() * 50}%`}
              y2={`${25 + Math.random() * 50}%`}
              stroke="hsl(var(--primary))"
              strokeWidth="0.5"
              className="animate-pulse"
              style={{ animationDelay: `${Math.random() * 2}s` }}
            />
          ))}
        </svg>

        {/* Scanline effect */}
        <div className="scanline" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Security banner */}
        <div className="mb-6 flex items-center justify-center gap-2 text-xs text-warning">
          <AlertTriangle className="h-4 w-4" />
          <span className="font-mono">CLASSIFIED ACCESS • GOVERNMENT OF INDIA</span>
        </div>

        <div className="glass-panel-elevated p-8 animate-fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                <div className="relative p-4 bg-primary/10 rounded-full border border-primary/30">
                  <Shield className="h-12 w-12 text-primary" />
                </div>
              </div>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-wider text-foreground mb-2">
              NETRA-X
            </h1>
            <p className="text-sm text-muted-foreground tracking-widest">
              NATIONAL EMERGENCY THREAT RESPONSE & ANALYSIS
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
              Access Level
            </label>
            <div className="grid grid-cols-2 gap-2">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all",
                    role === r.id
                      ? "bg-primary/10 border-primary/50 text-primary"
                      : "bg-muted/30 border-border/50 text-muted-foreground hover:border-primary/30"
                  )}
                >
                  <div className="text-xs font-semibold">{r.label}</div>
                  <div className="text-[10px] opacity-70">Clearance {r.clearance}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Officer ID
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Enter your Officer ID"
                  className="w-full h-12 pl-10 pr-4 bg-muted/30 border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                Secure Passphrase
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className="w-full h-12 pl-10 pr-12 bg-muted/30 border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* 2FA Toggle */}
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border border-border/30">
              <div className="flex items-center gap-2">
                <Fingerprint className="h-4 w-4 text-primary" />
                <span className="text-sm">Biometric Verification</span>
              </div>
              <div className="w-10 h-5 bg-primary/30 rounded-full relative cursor-pointer">
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-primary rounded-full" />
              </div>
            </div>

            <Button
              type="submit"
              variant="command"
              size="xl"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  AUTHENTICATING...
                </div>
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  SECURE ACCESS
                </>
              )}
            </Button>
          </form>

          {/* Security Footer */}
          <div className="mt-6 pt-4 border-t border-border/30 text-center">
            <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
              <Lock className="h-3 w-3" />
              <span>256-BIT AES ENCRYPTION • END-TO-END SECURE</span>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Unauthorized access is a criminal offense under IT Act 2000
          </p>
          <p className="text-[10px] text-muted-foreground mt-1 font-mono">
            v3.2.1 • Ministry of Home Affairs • Government of India
          </p>
        </div>
      </div>
    </div>
  );
}
