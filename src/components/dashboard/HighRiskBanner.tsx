import { AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HighRiskBannerProps {
  show: boolean;
}

export function HighRiskBanner({ show }: HighRiskBannerProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="mb-6 overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-destructive/20 animate-pulse-fast" />
          <div className="bg-gradient-to-r from-destructive/90 to-destructive/60 backdrop-blur-md border border-destructive shadow-[0_0_40px_-10px_rgba(239,68,68,0.5)] rounded-2xl p-4 flex items-center gap-4 relative z-10">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide flex items-center gap-2">
                ⚠ High Risk Call Detected
                <span className="bg-white text-destructive text-xs px-2 py-0.5 rounded font-bold ml-2">
                  IMMEDIATE ATTENTION
                </span>
              </h2>
              <p className="text-white/90 text-sm font-medium mt-1">
                Emotion classified as extreme distress. Immediate dispatch recommended. Caller may require urgent assistance.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
