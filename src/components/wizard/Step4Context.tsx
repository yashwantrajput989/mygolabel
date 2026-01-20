import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Package, Truck, Warehouse, Ship, Check, Info } from 'lucide-react';
import { BUSINESS_CONTEXTS, LABEL_SIZES, BARCODE_TYPES } from '@/data/labelData';
import { cn } from '@/lib/utils';

const contextIcons: Record<string, React.ReactNode> = {
  'outbound-delivery': <Truck className="w-5 h-5" />,
  'handling-unit': <Package className="w-5 h-5" />,
  'warehouse-order': <Warehouse className="w-5 h-5" />,
  'shipment': <Ship className="w-5 h-5" />,
};

export function Step4Context() {
  const { selectedContext, setSelectedContext, selectedSize, setSelectedSize, chunks, updateChunk, nextStep, prevStep } = useWizard();

  const barcodeChunks = chunks.filter(c => c.type === 'barcode');

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-20">
      {/* Info Message */}
      <div className="fiori-message-strip fiori-message-info mb-6">
        <Info className="w-4 h-4 flex-shrink-0" />
        <span>Define the data source (business context), physical label size, and barcode configurations.</span>
      </div>

      {/* Business Context Section */}
      <div className="fiori-section mb-6">
        <div className="fiori-section-header flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">1</span>
          Business Context
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BUSINESS_CONTEXTS.map((ctx) => (
              <button
                key={ctx.id}
                onClick={() => setSelectedContext(ctx)}
                className={cn(
                  'fiori-tile flex items-start gap-4 text-left',
                  selectedContext?.id === ctx.id && 'fiori-tile-selected'
                )}
              >
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                  selectedContext?.id === ctx.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                )}>
                  {contextIcons[ctx.id]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{ctx.name}</span>
                    {selectedContext?.id === ctx.id && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {ctx.fields.length} available fields
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Label Size Section */}
      <div className="fiori-section mb-6">
        <div className="fiori-section-header flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">2</span>
          Label Size
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-3">
            {LABEL_SIZES.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  'px-5 py-3 rounded-lg border-2 font-medium transition-all',
                  selectedSize?.id === size.id
                    ? 'border-primary bg-emphasis-1 text-primary'
                    : 'border-border bg-background text-foreground hover:border-primary/50'
                )}
              >
                {size.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Barcode Types Section */}
      {barcodeChunks.length > 0 && (
        <div className="fiori-section">
          <div className="fiori-section-header flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">3</span>
            Barcode Configuration
          </div>
          <div className="divide-y divide-border">
            {barcodeChunks.map((chunk) => (
              <div key={chunk.id} className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-foreground">{chunk.label}</span>
                  <span className="fiori-badge fiori-badge-warning">BARCODE</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {BARCODE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => updateChunk(chunk.id, { barcodeType: type.id as any })}
                      className={cn(
                        'p-3 rounded-lg border text-left transition-all',
                        chunk.barcodeType === type.id
                          ? 'border-primary bg-emphasis-1'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <span className="font-medium text-sm text-foreground">{type.name}</span>
                      <p className="text-xs text-muted-foreground mt-0.5">{type.description}</p>
                    </button>
                  ))}
                </div>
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
          <Button onClick={nextStep} disabled={!selectedContext || !selectedSize}>
            Continue <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
