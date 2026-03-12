import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnalysisResult } from '@/hooks/use-ser-simulation';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface FeaturesChartProps {
  result: AnalysisResult;
}

export function FeaturesChart({ result }: FeaturesChartProps) {
  const data = [
    { name: 'Pitch (Hz)', value: result.features.pitch, fill: '#3b82f6', max: 300 },
    { name: 'Energy (%)', value: result.features.energy, fill: '#8b5cf6', max: 100 },
    { name: 'Speech Rate', value: result.features.speechRate, fill: '#6366f1', max: 250 },
    { name: 'Spectral (Hz)', value: result.features.spectralCentroid, fill: '#a855f7', max: 4000 }
  ];

  // Normalize data for chart visualization
  const chartData = data.map(item => ({
    ...item,
    normalized: (item.value / item.max) * 100
  }));

  return (
    <Card className="glass-panel h-full">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          Extracted Vocal Features
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#8b949e', fontSize: 12, fontFamily: 'Sora' }} width={90} />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-black/80 border border-white/10 p-3 rounded-lg backdrop-blur-md">
                        <p className="text-white/70 text-xs font-semibold mb-1">{data.name}</p>
                        <p className="text-white font-mono font-bold text-lg">{data.value}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="normalized" radius={[0, 4, 4, 0]} barSize={16}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5">
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">MFCC Analysis</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success"></div>
              <span className="text-sm font-medium text-white">Extracted (13 coeffs)</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Audio Quality</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success"></div>
              <span className="text-sm font-medium text-white">SNR Optimal</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
