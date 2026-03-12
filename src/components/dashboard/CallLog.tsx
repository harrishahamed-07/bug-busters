import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AnalysisResult } from '@/hooks/use-ser-simulation';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { History } from 'lucide-react';

interface CallLogProps {
  history: AnalysisResult[];
}

export function CallLog({ history }: CallLogProps) {
  return (
    <Card className="glass-panel">
      <CardHeader className="border-b border-white/5 bg-black/20 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          Recent Call Analysis Log
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-black/40">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-white/50 font-semibold h-10 px-6">Call ID</TableHead>
              <TableHead className="text-white/50 font-semibold h-10">Time</TableHead>
              <TableHead className="text-white/50 font-semibold h-10">File</TableHead>
              <TableHead className="text-white/50 font-semibold h-10">Emotion</TableHead>
              <TableHead className="text-white/50 font-semibold h-10 text-right">Confidence</TableHead>
              <TableHead className="text-white/50 font-semibold h-10 text-right px-6">Risk Level</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((call, idx) => (
              <TableRow key={idx} className="border-white/5 hover:bg-white/5 transition-colors">
                <TableCell className="font-mono text-sm px-6 text-white/80">{call.id}</TableCell>
                <TableCell className="text-sm text-white/70 whitespace-nowrap">
                  {format(call.timestamp, 'HH:mm:ss')}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground truncate max-w-[200px]">
                  {call.filename}
                </TableCell>
                <TableCell>
                  <span className="capitalize font-semibold text-white/90 text-sm">
                    {call.emotion}
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono text-sm text-white/80">
                  {call.confidence}%
                </TableCell>
                <TableCell className="text-right px-6">
                  <Badge 
                    variant="outline" 
                    className={clsx(
                      "font-bold uppercase tracking-wider text-[10px] py-0.5",
                      call.riskLevel === 'HIGH' ? "border-destructive text-destructive bg-destructive/10" :
                      call.riskLevel === 'MEDIUM' ? "border-warning text-warning bg-warning/10" :
                      "border-success text-success bg-success/10"
                    )}
                  >
                    {call.riskLevel}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {history.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No calls analyzed yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
