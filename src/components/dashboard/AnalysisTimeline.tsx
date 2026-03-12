import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Radio, Cpu, BarChart3, Brain, ShieldAlert } from 'lucide-react';

const STEPS = [
  { label: 'Audio Received', description: 'WAV file loaded into buffer', icon: Radio },
  { label: 'Preprocessing', description: 'Noise reduction & normalization', icon: Cpu },
  { label: 'Feature Extraction', description: 'MFCC, pitch, energy analysis', icon: BarChart3 },
  { label: 'Emotion Classification', description: 'Neural network inference', icon: Brain },
  { label: 'Risk Assessment', description: 'Generating risk profile', icon: ShieldAlert },
];

interface AnalysisTimelineProps {
  currentStep: number;
}

export function AnalysisTimeline({ currentStep }: AnalysisTimelineProps) {
  const isActive = currentStep > 0;

  return (
    <div className="rounded-xl border border-border bg-card p-5 h-full">
      <div className="flex items-center gap-2 mb-5">
        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-blue-400 animate-pulse' : 'bg-muted-foreground'}`} />
        <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground">
          Analysis Pipeline
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {STEPS.map((step, index) => {
          const stepNum = index + 1;
          const isComplete = currentStep > stepNum;
          const isCurrent = currentStep === stepNum;
          const isPending = currentStep < stepNum;
          const Icon = step.icon;

          return (
            <div key={step.label} className="flex items-start gap-4 relative">
              {index < STEPS.length - 1 && (
                <div
                  className="absolute left-[18px] top-[36px] w-[2px] h-[calc(100%+4px)]"
                  style={{
                    background: isComplete
                      ? 'linear-gradient(to bottom, #22c55e, #22c55e)'
                      : 'rgba(255,255,255,0.07)'
                  }}
                />
              )}

              <div className="relative z-10 flex-shrink-0">
                {isComplete ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="w-9 h-9 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  </motion.div>
                ) : isCurrent ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-9 h-9 rounded-full bg-blue-500/20 border border-blue-500/60 flex items-center justify-center"
                  >
                    <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                  </motion.div>
                ) : (
                  <div className="w-9 h-9 rounded-full bg-muted/30 border border-border flex items-center justify-center">
                    <Icon className="w-4 h-4 text-muted-foreground/40" />
                  </div>
                )}
              </div>

              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2">
                  <p
                    className={`text-sm font-semibold transition-colors duration-300 ${
                      isComplete
                        ? 'text-green-400'
                        : isCurrent
                        ? 'text-blue-300'
                        : 'text-muted-foreground/50'
                    }`}
                  >
                    {step.label}
                  </p>
                  {isCurrent && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-xs text-blue-400 font-mono"
                    >
                      processing...
                    </motion.span>
                  )}
                </div>
                <p
                  className={`text-xs mt-0.5 transition-colors duration-300 ${
                    isComplete
                      ? 'text-muted-foreground'
                      : isCurrent
                      ? 'text-muted-foreground'
                      : 'text-muted-foreground/30'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {!isActive && (
        <p className="text-xs text-muted-foreground/40 text-center mt-4 font-mono">
          Awaiting audio input...
        </p>
      )}
    </div>
  );
}
