import { useState } from 'react';
import { Video, Maximize2, Volume2, VolumeX, AlertCircle, Camera, Thermometer, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: 'live' | 'offline' | 'recording';
  type: 'standard' | 'thermal' | 'night';
  hasAlert: boolean;
}

const cameras: CameraFeed[] = [
  { id: '1', name: 'CAM-DEL-001', location: 'Parliament Gate A', status: 'live', type: 'standard', hasAlert: true },
  { id: '2', name: 'CAM-MUM-042', location: 'Gateway of India', status: 'live', type: 'standard', hasAlert: false },
  { id: '3', name: 'CAM-BLR-018', location: 'DRDO HQ Entry', status: 'live', type: 'thermal', hasAlert: false },
  { id: '4', name: 'CAM-JNK-007', location: 'LoC Sector 4', status: 'live', type: 'night', hasAlert: true },
];

export function SurveillancePreview() {
  const [selectedCam, setSelectedCam] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);

  return (
    <div className="glass-panel-elevated h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Video className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-semibold tracking-wide">Live Surveillance</h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setMuted(!muted)}
            className="p-2 hover:bg-muted rounded transition-colors"
          >
            {muted ? <VolumeX className="h-4 w-4 text-muted-foreground" /> : <Volume2 className="h-4 w-4 text-primary" />}
          </button>
        </div>
      </div>

      <div className="flex-1 p-4">
        <div className="grid grid-cols-2 gap-3 h-full">
          {cameras.map((cam, index) => (
            <div
              key={cam.id}
              className={cn(
                "relative rounded-lg overflow-hidden cursor-pointer group transition-all",
                "bg-gradient-to-br from-muted/50 to-background border border-border/50",
                "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10",
                selectedCam === cam.id && "ring-2 ring-primary",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedCam(cam.id)}
            >
              {/* Simulated video feed background */}
              <div className="absolute inset-0 bg-gradient-to-br from-card to-background">
                {/* Grid overlay to simulate camera feed */}
                <div className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--primary) / 0.1) 2px, hsl(var(--primary) / 0.1) 4px)'
                  }}
                />
                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {cam.type === 'thermal' ? (
                    <Thermometer className="h-8 w-8 text-orange-500/30" />
                  ) : cam.type === 'night' ? (
                    <Eye className="h-8 w-8 text-green-500/30" />
                  ) : (
                    <Camera className="h-8 w-8 text-primary/30" />
                  )}
                </div>
              </div>

              {/* Alert indicator */}
              {cam.hasAlert && (
                <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-destructive/80 rounded text-[10px] font-bold text-destructive-foreground">
                  <AlertCircle className="h-3 w-3" />
                  ALERT
                </div>
              )}

              {/* Camera info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-background/90 to-transparent">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-mono text-primary">{cam.name}</div>
                    <div className="text-[10px] text-muted-foreground">{cam.location}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={cn(
                      "status-dot",
                      cam.status === 'live' && "status-active",
                      cam.status === 'offline' && "status-critical",
                      cam.status === 'recording' && "status-warning"
                    )} />
                    <span className="text-[10px] uppercase font-semibold">
                      {cam.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="h-6 w-6 text-primary" />
              </div>

              {/* Type indicator */}
              <div className="absolute top-2 left-2">
                <span className={cn(
                  "px-2 py-0.5 text-[10px] font-semibold uppercase rounded",
                  cam.type === 'thermal' && "bg-orange-500/20 text-orange-400",
                  cam.type === 'night' && "bg-green-500/20 text-green-400",
                  cam.type === 'standard' && "bg-primary/20 text-primary"
                )}>
                  {cam.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-border/50 flex items-center justify-between">
        <span className="text-xs text-muted-foreground font-mono">
          {cameras.filter(c => c.status === 'live').length}/{cameras.length} FEEDS ACTIVE
        </span>
        <button className="btn-command text-xs py-2">
          Open Full Grid
        </button>
      </div>
    </div>
  );
}
