


import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Link2, Check, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Step5MapFields() {
  const { chunks, selectedContext, updateChunk, nextStep, prevStep } = useWizard();

  const dynamicChunks = chunks.filter(c => !c.isStatic);
  const mappedCount = dynamicChunks.filter(c => c.fieldMapping).length;
  const progress = dynamicChunks.length ? (mappedCount / dynamicChunks.length) * 100 : 0;

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-20">
      {/* Info Message */}
      <div className="fiori-message-strip fiori-message-info mb-6">
        <Info className="w-4 h-4 flex-shrink-0" />
        <span>Connect your dynamic label elements to SAP fields from the <strong>{selectedContext?.name}</strong> context.</span>
      </div>

      {/* Progress Card */}
      <div className="fiori-section p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Mapping Progress</span>
          <span className="text-sm text-muted-foreground">
            {mappedCount} of {dynamicChunks.length} mapped
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {dynamicChunks.length === 0 ? (
        <div className="fiori-section p-8 text-center">
          <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-foreground font-medium">No dynamic fields to map</p>
          <p className="text-sm text-muted-foreground mt-1">Go back and mark some fields as Dynamic.</p>
        </div>
      ) : (
        <div className="fiori-section">
          <div className="fiori-section-header">Field Mappings</div>
          <div className="divide-y divide-border">
            {dynamicChunks.map((chunk) => (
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
                      {chunk.fieldMapping && (
                        <Check className="w-4 h-4 text-success" />
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link2 className="w-4 h-4 text-muted-foreground" />
                    <select
                      value={chunk.fieldMapping || ''}
                      onChange={(e) => updateChunk(chunk.id, { fieldMapping: e.target.value })}
                      className="fiori-form-field w-64"
                    >
                      <option value="">Select a field...</option>
                      {selectedContext?.fields.map((field) => (
                        <option key={field.path} value={field.path}>
                          {field.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {chunk.fieldMapping && (
                  <div className="mt-3 pl-4 border-l-2 border-success/30">
                    <code className="text-xs text-success bg-[hsl(145,60%,95%)] px-2 py-1 rounded">
                      {chunk.fieldMapping}
                    </code>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 z-40">
        <div className="container flex items-center justify-between">
          <Button variant="outline" onClick={prevStep}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button onClick={nextStep}>
            Generate ZPL <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
