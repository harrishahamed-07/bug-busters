import { useSERAnalysis } from '@/hooks/use-ser-simulation';
import { Header } from '@/components/dashboard/Header';
import { UploadSection } from '@/components/dashboard/UploadSection';
import { AnalysisTimeline } from '@/components/dashboard/AnalysisTimeline';
import { ResultsPanel } from '@/components/dashboard/ResultsPanel';
import { HighRiskBanner } from '@/components/dashboard/HighRiskBanner';
import { FeaturesChart } from '@/components/dashboard/FeaturesChart';
import { CallLog } from '@/components/dashboard/CallLog';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const { status, currentStep, result, history, analyze, reset } = useSERAnalysis();

  const showHighRiskBanner = result !== null && result.riskLevel === 'HIGH';

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-x-hidden">
      {/* Dynamic background lighting based on status */}
      <div 
        className="absolute top-0 inset-x-0 h-[500px] opacity-20 pointer-events-none transition-colors duration-1000 mix-blend-screen"
        style={{
          background: showHighRiskBanner 
            ? 'radial-gradient(circle at 50% 0%, #ef4444 0%, transparent 70%)' 
            : 'radial-gradient(circle at 50% 0%, #3b82f6 0%, transparent 70%)'
        }}
      />

      <Header />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-8 relative z-10 flex flex-col gap-6">
        
        <HighRiskBanner show={showHighRiskBanner} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <UploadSection onAnalyze={analyze} status={status} onReset={reset} />
          </div>
          <div className="lg:col-span-2">
            <AnalysisTimeline currentStep={currentStep} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {status === 'complete' && result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5, staggerChildren: 0.1 }}
              className="flex flex-col gap-6"
            >
              <ResultsPanel result={result} />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <FeaturesChart result={result} />
                </div>
                <div className="lg:col-span-2">
                  <CallLog history={history} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {status === 'idle' && (
          <div className="mt-8">
            <CallLog history={history} />
          </div>
        )}

      </main>
    </div>
  );
}
