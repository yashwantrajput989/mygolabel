import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Lock, Zap, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Step3Configure() {
  const { chunks, updateChunk, nextStep, prevStep } = useWizard();

  const staticCount = chunks.filter(c => c.isStatic).length;
  const dynamicCount = chunks.filter(c => !c.isStatic).length;

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-20">
      {/* Info Message */}
      <div className="fiori-message-strip fiori-message-info mb-6">
        <Info className="w-4 h-4 flex-shrink-0" />
        <span>For each element, decide if it should show a fixed value or be filled dynamically from SAP data.</span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="fiori-section p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <Lock className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">{staticCount}</p>
              <p className="text-sm text-muted-foreground">Static fields</p>
            </div>
          </div>
        </div>
        <div className="fiori-section p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emphasis-1 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-primary">{dynamicCount}</p>
              <p className="text-sm text-muted-foreground">Dynamic fields</p>
            </div>
          </div>
        </div>
      </div>

      {/* Elements List */}
      <div className="fiori-section">
        <div className="fiori-section-header">Configure Elements</div>
        <div className="divide-y divide-border">
          {chunks.map((chunk) => (
            <div key={chunk.id} className="p-4">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      'fiori-badge',
                      chunk.type === 'text' ? 'fiori-badge-info' : 'fiori-badge-warning'
                    )}>
                      {chunk.type.toUpperCase()}
                    </span>
                    <span className="font-medium text-foreground">{chunk.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Position: ({chunk.x.toFixed(0)}%, {chunk.y.toFixed(0)}%) • 
                    Size: {chunk.width.toFixed(0)}% × {chunk.height.toFixed(0)}%
                  </p>
                </div>

                <div className="flex border border-border rounded-md overflow-hidden">
                  <button
                    onClick={() => updateChunk(chunk.id, { isStatic: true })}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 text-sm transition-colors',
                      chunk.isStatic
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background text-foreground hover:bg-muted'
                    )}
                  >
                    <Lock className="w-4 h-4" />
                    Static
                  </button>
                  <button
                    onClick={() => updateChunk(chunk.id, { isStatic: false })}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 text-sm transition-colors border-l border-border',
                      !chunk.isStatic
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background text-foreground hover:bg-muted'
                    )}
                  >
                    <Zap className="w-4 h-4" />
                    Dynamic
                  </button>
                </div>
              </div>

              {chunk.isStatic && (
                <div className="mt-4 pl-4 border-l-2 border-border">
                  <div className="fiori-form-group">
                    <label className="fiori-form-label">Fixed Value</label>
                    <input
                      type="text"
                      value={chunk.value || ''}
                      onChange={(e) => updateChunk(chunk.id, { value: e.target.value })}
                      placeholder="Enter the static text..."
                      className="fiori-form-field max-w-md"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 z-40">
        <div className="container flex items-center justify-between">
          <Button variant="outline" onClick={prevStep}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button onClick={nextStep}>
            Continue <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
