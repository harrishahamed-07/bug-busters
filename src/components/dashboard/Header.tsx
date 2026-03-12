import { ShieldAlert, Activity } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function Header() {
  return (
    <header className="w-full border-b border-white/5 bg-card/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
            <ShieldAlert className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-none">
              Speech Emotion Recognition
            </h1>
            <p className="text-xs text-muted-foreground font-medium">
              Emergency Call Analysis System
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse-fast" />
            <span className="text-xs font-semibold text-success uppercase tracking-wider">System Online</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground font-mono">Active Calls: <span className="text-white font-bold">3</span></span>
          </div>
        </div>
      </div>
    </header>
  );
}
