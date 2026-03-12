import { AlertCircle, Flame, Shield, CheckCircle2, Wine } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { AnalysisResult, Emotion } from '@/hooks/use-ser-simulation';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface ResultsPanelProps {
  result: AnalysisResult;
}

const emotionConfig: Record<Emotion, { icon: any, label: string, color: string, bg: string }> = {
  stress: { icon: AlertCircle, label: 'Stress / Panic', color: 'text-warning', bg: 'bg-warning/20' },
  anger: { icon: Flame, label: 'Aggression / Anger', color: 'text-destructive', bg: 'bg-destructive/20' },
  pain: { icon: AlertCircle, label: 'Pain / Distress', color: 'text-destructive', bg: 'bg-destructive/20' },
  drunk: { icon: Wine, label: 'Intoxicated', color: 'text-orange-500', bg: 'bg-orange-500/20' },
  neutral: { icon: CheckCircle2, label: 'Neutral / Calm', color: 'text-success', bg: 'bg-success/20' },
};

export function ResultsPanel({ result }: ResultsPanelProps) {
  const emotion = emotionConfig[result.emotion];
  const EmotionIcon = emotion.icon;

  const cardGlowClass = 
    result.riskLevel === 'HIGH' ? 'risk-glow-high' :
    result.riskLevel === 'MEDIUM' ? 'risk-glow-medium' : 'risk-glow-low';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className={clsx("glass-panel h-full overflow-hidden relative", cardGlowClass)}>
          <div className={`absolute top-0 right-0 p-8 opacity-5 ${emotion.color}`}>
            <EmotionIcon className="w-32 h-32" />
          </div>
          <CardContent className="p-6 relative z-10 flex flex-col items-center text-center">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">Primary Emotion</h3>
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${emotion.bg}`}>
              <EmotionIcon className={`w-8 h-8 ${emotion.color}`} />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">{emotion.label}</h2>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="glass-panel h-full">
          <CardContent className="p-6 flex flex-col items-center text-center justify-between h-full">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">Confidence Score</h3>
            
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" className="stroke-white/10" strokeWidth="12" fill="none" />
                <motion.circle 
                  cx="64" cy="64" r="56" 
                  className="stroke-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" 
                  strokeWidth="12" fill="none" 
                  strokeDasharray="351.85"
                  initial={{ strokeDashoffset: 351.85 }}
                  animate={{ strokeDashoffset: 351.85 - (351.85 * result.confidence) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-mono font-bold text-white">{result.confidence}</span>
                <span className="text-xs text-white/50">%</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Model certainty level</p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className={clsx("glass-panel h-full flex flex-col justify-center", cardGlowClass)}>
          <CardContent className="p-6 text-center">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">Assessed Risk Level</h3>
            <div className="flex flex-col items-center gap-4">
              <div className={clsx(
                "px-8 py-4 rounded-xl border-2 shadow-xl",
                result.riskLevel === 'HIGH' ? "bg-destructive/20 border-destructive text-destructive shadow-destructive/20" :
                result.riskLevel === 'MEDIUM' ? "bg-warning/20 border-warning text-warning shadow-warning/20" :
                "bg-success/20 border-success text-success shadow-success/20"
              )}>
                <span className="text-4xl font-bold tracking-widest">{result.riskLevel}</span>
              </div>
              <p className="text-sm text-white/70 font-medium">
                {result.riskLevel === 'HIGH' ? 'Critical escalation required.' :
                 result.riskLevel === 'MEDIUM' ? 'Monitor call closely.' : 
                 'Standard procedures apply.'}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
