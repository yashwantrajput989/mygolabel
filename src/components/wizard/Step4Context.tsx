import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Package, Truck, Warehouse, Ship, Check } from 'lucide-react';
import { BUSINESS_CONTEXTS, LABEL_SIZES, BARCODE_TYPES } from '@/data/labelData';
import { cn } from '@/lib/utils';

const contextIcons: Record<string, React.ReactNode> = {
  'outbound-delivery': <Truck className="w-6 h-6" />,
  'handling-unit': <Package className="w-6 h-6" />,
  'warehouse-order': <Warehouse className="w-6 h-6" />,
  'shipment': <Ship className="w-6 h-6" />,
};

export function Step4Context() {
  const { selectedContext, setSelectedContext, selectedSize, setSelectedSize, chunks, updateChunk, nextStep, prevStep } = useWizard();

  const barcodeChunks = chunks.filter(c => c.type === 'barcode');

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-24">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Print Context & Properties</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Define where the data comes from and how the label should print.
        </p>
      </div>

      {/* Business Context */}
      <div className="mb-10">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">1</span>
          Select Business Context
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BUSINESS_CONTEXTS.map((ctx) => (
            <button
              key={ctx.id}
              onClick={() => setSelectedContext(ctx)}
              className={cn(
                'flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all duration-200',
                selectedContext?.id === ctx.id
                  ? 'border-primary bg-primary/10 glow-primary-sm'
                  : 'border-border bg-card hover:border-primary/50 hover:bg-secondary/30'
              )}
            >
              <div className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center',
                selectedContext?.id === ctx.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
              )}>
                {contextIcons[ctx.id]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{ctx.name}</span>
                  {selectedContext?.id === ctx.id && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {ctx.fields.length} available fields
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Label Size */}
      <div className="mb-10">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">2</span>
          Select Label Size
        </h3>
        <div className="flex flex-wrap gap-3">
          {LABEL_SIZES.map((size) => (
            <button
              key={size.id}
              onClick={() => setSelectedSize(size)}
              className={cn(
                'px-6 py-4 rounded-xl border-2 font-mono text-lg transition-all duration-200',
                selectedSize?.id === size.id
                  ? 'border-primary bg-primary/10 text-primary glow-primary-sm'
                  : 'border-border bg-card hover:border-primary/50 text-muted-foreground'
              )}
            >
              {size.name}
            </button>
          ))}
        </div>
      </div>

      {/* Barcode Types */}
      {barcodeChunks.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">3</span>
            Configure Barcode Types
          </h3>
          <div className="space-y-4">
            {barcodeChunks.map((chunk) => (
              <div key={chunk.id} className="glass-strong rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium">{chunk.label}</span>
                  <span className="text-xs font-mono text-muted-foreground px-2 py-1 bg-warning/20 text-warning rounded">
                    BARCODE
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {BARCODE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => updateChunk(chunk.id, { barcodeType: type.id as any })}
                      className={cn(
                        'p-3 rounded-lg border text-left transition-all duration-200',
                        chunk.barcodeType === type.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <span className="font-medium text-sm">{type.name}</span>
                      <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong rounded-full px-6 py-3">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <Button variant="hero" onClick={nextStep} disabled={!selectedContext || !selectedSize}>
          Map Fields <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
