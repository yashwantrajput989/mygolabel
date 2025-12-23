import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Link2, Check, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Step5MapFields() {
  const { chunks, selectedContext, updateChunk, nextStep, prevStep } = useWizard();

  const dynamicChunks = chunks.filter(c => !c.isStatic);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-24">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Map Business Fields</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Connect your label chunks to SAP data from the <span className="text-primary font-medium">{selectedContext?.name}</span> context.
        </p>
      </div>

      {dynamicChunks.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl">
          <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No dynamic fields to map.</p>
          <p className="text-sm text-muted-foreground mt-2">Go back and mark some fields as Dynamic.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {dynamicChunks.map((chunk, index) => (
            <div
              key={chunk.id}
              className="glass-strong rounded-xl p-5 animate-slide-up"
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
                </div>

                <div className="flex items-center gap-3">
                  <Link2 className="w-5 h-5 text-muted-foreground" />
                  <select
                    value={chunk.fieldMapping || ''}
                    onChange={(e) => updateChunk(chunk.id, { fieldMapping: e.target.value })}
                    className="w-64 px-4 py-2 bg-input rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Select a field...</option>
                    {selectedContext?.fields.map((field) => (
                      <option key={field.path} value={field.path}>
                        {field.name}
                      </option>
                    ))}
                  </select>
                  {chunk.fieldMapping && (
                    <Check className="w-5 h-5 text-success" />
                  )}
                </div>
              </div>

              {chunk.fieldMapping && (
                <div className="mt-3 pt-3 border-t border-border">
                  <code className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                    {chunk.fieldMapping}
                  </code>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Progress */}
      <div className="mt-8 glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Mapping Progress</span>
          <span className="text-sm font-mono">
            {dynamicChunks.filter(c => c.fieldMapping).length} / {dynamicChunks.length}
          </span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 glow-primary-sm"
            style={{
              width: `${dynamicChunks.length ? (dynamicChunks.filter(c => c.fieldMapping).length / dynamicChunks.length) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong rounded-full px-6 py-3">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <Button variant="hero" onClick={nextStep}>
          Generate ZPL <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
