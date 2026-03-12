import { useState, useRef } from 'react';
import { UploadCloud, FileAudio, Play, X, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface UploadSectionProps {
  onAnalyze: (file: File) => void;
  status: 'idle' | 'analyzing' | 'complete';
  onReset: () => void;
}

export function UploadSection({ onAnalyze, status, onReset }: UploadSectionProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.name.endsWith('.wav')) {
      setSelectedFile(file);
    } else {
      alert("Please upload a .wav file");
    }
  };

  if (status !== 'idle') {
    return (
      <Card className="glass-panel h-full overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary/20">
          {status === 'analyzing' && (
            <motion.div 
              className="h-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "linear" }}
            />
          )}
        </div>
        <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center border border-white/10 relative">
            <FileAudio className="w-10 h-10 text-primary" />
            {status === 'analyzing' && (
              <span className="absolute inset-0 rounded-full border-[3px] border-primary border-t-transparent animate-spin" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1 font-mono">{selectedFile?.name}</h3>
            <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">
              {status === 'analyzing' ? 'Processing Audio Stream...' : 'Analysis Complete'}
            </p>
          </div>
          {status === 'complete' && (
            <Button 
              onClick={() => { setSelectedFile(null); onReset(); }} 
              variant="outline" 
              className="mt-4 border-white/10 hover:bg-white/5"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Analyze Another Call
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-panel h-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <UploadCloud className="w-5 h-5 text-primary" />
          Input Source
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!selectedFile ? (
          <div 
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
              dragActive ? 'border-primary bg-primary/5' : 'border-white/10 bg-black/20 hover:border-white/20 hover:bg-black/40'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <UploadCloud className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-white font-medium mb-1">Drag & Drop Call Audio</h3>
            <p className="text-sm text-muted-foreground mb-6">Supports .wav format only</p>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".wav"
              className="hidden"
              onChange={handleChange}
            />
            <Button 
              variant="secondary" 
              onClick={() => fileInputRef.current?.click()}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/5"
            >
              Browse Files
            </Button>
          </div>
        ) : (
          <div className="border border-white/10 rounded-xl p-6 bg-black/20 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 border border-primary/30">
              <FileAudio className="w-8 h-8 text-primary" />
            </div>
            <p className="text-white font-mono text-sm mb-6 break-all bg-black/40 py-2 px-4 rounded-lg inline-block border border-white/5">
              {selectedFile.name}
            </p>
            <div className="flex gap-3 justify-center">
              <Button 
                variant="outline" 
                onClick={() => setSelectedFile(null)}
                className="border-white/10 hover:bg-white/5 hover:text-white"
              >
                <X className="w-4 h-4 mr-2" />
                Clear
              </Button>
              <Button 
                className="bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_-5px_rgba(59,130,246,0.6)]"
                onClick={() => onAnalyze(selectedFile)}
              >
                <Play className="w-4 h-4 mr-2" />
                Analyze Call
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
