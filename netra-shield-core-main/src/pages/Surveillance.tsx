import { useState } from 'react';
import { 
  Video, 
  Grid3X3, 
  Maximize2, 
  Camera, 
  Thermometer, 
  Eye, 
  AlertCircle,
  Filter,
  Search,
  Flag,
  Download,
  Clock,
  Play,
  Pause
} from 'lucide-react';
import { CommandLayout } from '@/components/layout/CommandLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CameraFeed {
  id: string;
  name: string;
  location: string;
  region: string;
  status: 'live' | 'offline' | 'recording';
  type: 'standard' | 'thermal' | 'night' | 'drone';
  hasAlert: boolean;
  aiDetection?: string;
}

const cameraFeeds: CameraFeed[] = [
  { id: '1', name: 'CAM-DEL-001', location: 'Parliament House Gate A', region: 'Delhi', status: 'live', type: 'standard', hasAlert: true, aiDetection: 'Suspicious Package' },
  { id: '2', name: 'CAM-DEL-002', location: 'India Gate North', region: 'Delhi', status: 'live', type: 'standard', hasAlert: false },
  { id: '3', name: 'CAM-MUM-042', location: 'Gateway of India', region: 'Mumbai', status: 'live', type: 'standard', hasAlert: false },
  { id: '4', name: 'CAM-MUM-043', location: 'CST Station Main', region: 'Mumbai', status: 'live', type: 'thermal', hasAlert: true, aiDetection: 'Crowd Density High' },
  { id: '5', name: 'CAM-BLR-018', location: 'DRDO HQ Entry', region: 'Bengaluru', status: 'live', type: 'thermal', hasAlert: false },
  { id: '6', name: 'CAM-JNK-007', location: 'LoC Sector 4 Bunker', region: 'J&K', status: 'live', type: 'night', hasAlert: true, aiDetection: 'Movement Detected' },
  { id: '7', name: 'DRONE-PNB-001', location: 'Punjab Border Patrol', region: 'Punjab', status: 'live', type: 'drone', hasAlert: false },
  { id: '8', name: 'CAM-CHN-012', location: 'Chennai Port Entry', region: 'Chennai', status: 'live', type: 'standard', hasAlert: false },
  { id: '9', name: 'SAT-IND-001', location: 'Satellite Feed - North', region: 'National', status: 'live', type: 'standard', hasAlert: false },
  { id: '10', name: 'CAM-KOL-008', location: 'Howrah Bridge West', region: 'Kolkata', status: 'offline', type: 'standard', hasAlert: false },
  { id: '11', name: 'CAM-HYD-015', location: 'Charminar Square', region: 'Hyderabad', status: 'live', type: 'standard', hasAlert: false },
  { id: '12', name: 'DRONE-RAJ-003', location: 'Rajasthan Border Sweep', region: 'Rajasthan', status: 'live', type: 'drone', hasAlert: true, aiDetection: 'Vehicle Movement' },
];

const typeIcons = {
  standard: Camera,
  thermal: Thermometer,
  night: Eye,
  drone: Video,
};

export default function Surveillance() {
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null);
  const [gridSize, setGridSize] = useState<4 | 6 | 9 | 12>(9);
  const [filter, setFilter] = useState<'all' | 'alerts' | 'thermal' | 'drone'>('all');
  const [isPlaying, setIsPlaying] = useState(true);

  const filteredFeeds = cameraFeeds.filter(feed => {
    if (filter === 'alerts') return feed.hasAlert;
    if (filter === 'thermal') return feed.type === 'thermal';
    if (filter === 'drone') return feed.type === 'drone';
    return true;
  }).slice(0, gridSize);

  const gridCols = {
    4: 'grid-cols-2',
    6: 'grid-cols-3',
    9: 'grid-cols-3',
    12: 'grid-cols-4',
  };

  return (
    <CommandLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-wide">Unified Surveillance Grid</h1>
            <p className="text-sm text-muted-foreground">
              {cameraFeeds.filter(c => c.status === 'live').length} active feeds • {cameraFeeds.filter(c => c.hasAlert).length} alerts
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search feeds..."
                className="w-64 h-9 pl-9 pr-4 bg-muted/30 border border-border/50 rounded-md text-sm focus:outline-none focus:border-primary/50"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-1 bg-muted/30 rounded-md p-1">
              {(['all', 'alerts', 'thermal', 'drone'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-semibold uppercase rounded transition-all",
                    filter === f ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Grid Size */}
            <div className="flex items-center gap-1 bg-muted/30 rounded-md p-1">
              {([4, 6, 9, 12] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setGridSize(size)}
                  className={cn(
                    "w-8 h-8 flex items-center justify-center text-xs font-bold rounded transition-all",
                    gridSize === size ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>

            {/* Play/Pause */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Main Grid */}
        <div className={cn(
          "flex-1 grid gap-3",
          gridCols[gridSize],
          gridSize === 9 ? "grid-rows-3" : gridSize === 12 ? "grid-rows-3" : "grid-rows-2"
        )}>
          {filteredFeeds.map((feed, index) => {
            const TypeIcon = typeIcons[feed.type];
            return (
              <div
                key={feed.id}
                className={cn(
                  "relative rounded-lg overflow-hidden cursor-pointer group transition-all",
                  "bg-gradient-to-br from-card to-background border border-border/50",
                  "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10",
                  selectedFeed === feed.id && "ring-2 ring-primary",
                  "animate-fade-in-up"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedFeed(feed.id)}
              >
                {/* Video Feed Background */}
                <div className="absolute inset-0">
                  {/* Simulated feed */}
                  <div className={cn(
                    "w-full h-full",
                    feed.type === 'thermal' && "bg-gradient-to-br from-orange-950/50 to-red-950/50",
                    feed.type === 'night' && "bg-gradient-to-br from-green-950/50 to-emerald-950/50",
                    feed.type === 'drone' && "bg-gradient-to-br from-blue-950/50 to-cyan-950/50",
                    feed.type === 'standard' && "bg-gradient-to-br from-card to-muted/30"
                  )}>
                    {/* Scanlines */}
                    <div className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--foreground) / 0.05) 2px, hsl(var(--foreground) / 0.05) 4px)'
                      }}
                    />
                    {/* Center icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <TypeIcon className="h-16 w-16" />
                    </div>
                  </div>
                </div>

                {/* AI Detection Overlay */}
                {feed.aiDetection && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-24 h-24 border-2 border-destructive animate-pulse rounded-lg flex items-center justify-center">
                      <span className="text-[10px] text-destructive font-bold bg-destructive/20 px-2 py-1 rounded">
                        AI DETECTED
                      </span>
                    </div>
                  </div>
                )}

                {/* Alert Badge */}
                {feed.hasAlert && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-destructive/90 rounded text-[10px] font-bold text-destructive-foreground animate-pulse">
                    <AlertCircle className="h-3 w-3" />
                    {feed.aiDetection || 'ALERT'}
                  </div>
                )}

                {/* Type Badge */}
                <div className="absolute top-2 left-2">
                  <span className={cn(
                    "px-2 py-0.5 text-[10px] font-semibold uppercase rounded flex items-center gap-1",
                    feed.type === 'thermal' && "bg-orange-500/20 text-orange-400",
                    feed.type === 'night' && "bg-green-500/20 text-green-400",
                    feed.type === 'drone' && "bg-blue-500/20 text-blue-400",
                    feed.type === 'standard' && "bg-primary/20 text-primary"
                  )}>
                    <TypeIcon className="h-3 w-3" />
                    {feed.type}
                  </span>
                </div>

                {/* Status */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2">
                  <div className={cn(
                    "flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold",
                    feed.status === 'live' && "bg-success/20 text-success",
                    feed.status === 'offline' && "bg-destructive/20 text-destructive",
                    feed.status === 'recording' && "bg-warning/20 text-warning"
                  )}>
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      feed.status === 'live' && "bg-success animate-pulse",
                      feed.status === 'offline' && "bg-destructive",
                      feed.status === 'recording' && "bg-warning animate-pulse"
                    )} />
                    {feed.status.toUpperCase()}
                  </div>
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background/95 via-background/80 to-transparent">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono text-primary">{feed.name}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{feed.location}</div>
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono">
                      {feed.region}
                    </div>
                  </div>
                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button variant="glass" size="icon" className="h-8 w-8">
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                  <Button variant="glass" size="icon" className="h-8 w-8">
                    <Flag className="h-4 w-4" />
                  </Button>
                  <Button variant="glass" size="icon" className="h-8 w-8">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>

                {/* Timestamp */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
                  <Clock className="h-3 w-3" />
                  {new Date().toLocaleTimeString()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Timeline Scrubber */}
        <div className="glass-panel p-3 flex items-center gap-4">
          <span className="text-xs text-muted-foreground font-mono">00:00:00</span>
          <div className="flex-1 h-2 bg-muted/30 rounded-full relative">
            <div className="absolute left-0 top-0 w-3/4 h-full bg-primary/50 rounded-full" />
            <div className="absolute left-3/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg cursor-pointer" />
          </div>
          <span className="text-xs text-muted-foreground font-mono">LIVE</span>
        </div>
      </div>
    </CommandLayout>
  );
}
