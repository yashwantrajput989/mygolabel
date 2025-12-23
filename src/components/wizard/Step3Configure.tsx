import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Lock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Step3Configure() {
  const { chunks, updateChunk, nextStep, prevStep } = useWizard();

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Static or Dynamic?</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          For each chunk, decide if it should show a fixed value or be filled dynamically from SAP.
        </p>
      </div>

      <div className="grid gap-4">
        {chunks.map((chunk, index) => (
          <div
            key={chunk.id}
            className="glass-strong rounded-xl p-5 transition-all duration-300 hover:border-primary/30"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    'text-xs font-mono px-2 py-0.5 rounded',
                    chunk.type === 'text' ? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'
                  )}>
                    {chunk.type.toUpperCase()}
                  </span>
                  <span className="font-medium">{chunk.label}</span>
                </div>
                <div className="text-sm text-muted-foreground font-mono">
                  Position: ({chunk.x.toFixed(0)}%, {chunk.y.toFixed(0)}%) • 
                  Size: {chunk.width.toFixed(0)}% × {chunk.height.toFixed(0)}%
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => updateChunk(chunk.id, { isStatic: true })}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200',
                    chunk.isStatic
                      ? 'border-primary bg-primary/20 text-primary'
                      : 'border-border bg-transparent text-muted-foreground hover:border-primary/50'
                  )}
                >
                  <Lock className="w-4 h-4" />
                  <span className="text-sm font-medium">Static</span>
                </button>
                <button
                  onClick={() => updateChunk(chunk.id, { isStatic: false })}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200',
                    !chunk.isStatic
                      ? 'border-primary bg-primary/20 text-primary'
                      : 'border-border bg-transparent text-muted-foreground hover:border-primary/50'
                  )}
                >
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">Dynamic</span>
                </button>
              </div>
            </div>

            {chunk.isStatic && (
              <div className="mt-4 pt-4 border-t border-border">
                <label className="text-sm text-muted-foreground">Fixed Value</label>
                <input
                  type="text"
                  value={chunk.value || ''}
                  onChange={(e) => updateChunk(chunk.id, { value: e.target.value })}
                  placeholder="Enter the static text..."
                  className="w-full mt-1 px-3 py-2 bg-input rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 glass rounded-xl p-4 flex items-center justify-between">
        <div className="flex gap-6">
          <div>
            <span className="text-2xl font-bold text-primary">
              {chunks.filter(c => c.isStatic).length}
            </span>
            <span className="text-sm text-muted-foreground ml-2">Static fields</span>
          </div>
          <div>
            <span className="text-2xl font-bold text-foreground">
              {chunks.filter(c => !c.isStatic).length}
            </span>
            <span className="text-sm text-muted-foreground ml-2">Dynamic fields</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong rounded-full px-6 py-3">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <Button variant="hero" onClick={nextStep}>
          Define Context <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
