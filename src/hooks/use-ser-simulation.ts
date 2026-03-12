import { useState, useCallback } from 'react';

export type Emotion = 'stress' | 'anger' | 'pain' | 'drunk' | 'neutral';
export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface VocalFeatures {
  pitch: number;
  energy: number;
  speechRate: number;
  spectralCentroid: number;
  mfccReady: boolean;
}

export interface AnalysisResult {
  id: string;
  timestamp: Date;
  filename: string;
  emotion: Emotion;
  confidence: number;
  riskLevel: RiskLevel;
  features: VocalFeatures;
}

const EMOTION_WEIGHTS = [
  { emotion: 'stress', weight: 35 },
  { emotion: 'anger', weight: 25 },
  { emotion: 'pain', weight: 15 },
  { emotion: 'drunk', weight: 15 },
  { emotion: 'neutral', weight: 10 },
] as const;

function generateRandomResult(filename: string): AnalysisResult {
  const rand = Math.random() * 100;
  let cumulative = 0;
  let selectedEmotion: Emotion = 'neutral';
  
  for (const item of EMOTION_WEIGHTS) {
    cumulative += item.weight;
    if (rand <= cumulative) {
      selectedEmotion = item.emotion as Emotion;
      break;
    }
  }

  const confidence = Math.floor(Math.random() * (98 - 75 + 1) + 75);
  
  let riskLevel: RiskLevel = 'LOW';
  if ((selectedEmotion === 'stress' || selectedEmotion === 'anger' || selectedEmotion === 'pain') && confidence > 70) {
    riskLevel = 'HIGH';
  } else if (selectedEmotion === 'drunk' || selectedEmotion === 'stress') {
    riskLevel = 'MEDIUM';
  }

  return {
    id: `CALL-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    timestamp: new Date(),
    filename,
    emotion: selectedEmotion,
    confidence,
    riskLevel,
    features: {
      pitch: Math.floor(Math.random() * (250 - 80) + 80),
      energy: Math.floor(Math.random() * (95 - 40) + 40),
      speechRate: Math.floor(Math.random() * (200 - 100) + 100),
      spectralCentroid: Math.floor(Math.random() * (3000 - 1000) + 1000),
      mfccReady: true
    }
  };
}

const INITIAL_HISTORY: AnalysisResult[] = [
  {
    id: 'CALL-X7B9A1',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    filename: '911_dispatch_104.wav',
    emotion: 'stress',
    confidence: 89,
    riskLevel: 'HIGH',
    features: { pitch: 210, energy: 88, speechRate: 180, spectralCentroid: 2400, mfccReady: true }
  },
  {
    id: 'CALL-M2V4P8',
    timestamp: new Date(Date.now() - 1000 * 60 * 42),
    filename: 'non_emergency_noise.wav',
    emotion: 'neutral',
    confidence: 92,
    riskLevel: 'LOW',
    features: { pitch: 120, energy: 45, speechRate: 110, spectralCentroid: 1200, mfccReady: true }
  },
  {
    id: 'CALL-K9L1Z5',
    timestamp: new Date(Date.now() - 1000 * 60 * 85),
    filename: 'domestic_disturbance_33.wav',
    emotion: 'anger',
    confidence: 82,
    riskLevel: 'HIGH',
    features: { pitch: 180, energy: 95, speechRate: 160, spectralCentroid: 2800, mfccReady: true }
  }
];

export function useSERAnalysis() {
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>(INITIAL_HISTORY);
  const [file, setFile] = useState<File | null>(null);

  const analyze = useCallback(async (selectedFile: File) => {
    setFile(selectedFile);
    setStatus('analyzing');
    setResult(null);
    setCurrentStep(0);

    const steps = 5;
    const stepDuration = 600; // ms

    for (let i = 0; i <= steps; i++) {
      setCurrentStep(i);
      if (i < steps) {
        await new Promise(resolve => setTimeout(resolve, stepDuration));
      }
    }

    const newResult = generateRandomResult(selectedFile.name);
    setResult(newResult);
    setHistory(prev => [newResult, ...prev].slice(0, 10)); // Keep last 10
    setStatus('complete');
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setResult(null);
    setCurrentStep(0);
    setFile(null);
  }, []);

  return {
    status,
    currentStep,
    result,
    history,
    file,
    analyze,
    reset
  };
}
