import { useEffect } from 'react';
import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Copy, RefreshCw, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

function generateZPL(wizard: ReturnType<typeof useWizard>): string {
  const { chunks, selectedSize, selectedContext } = wizard;
  
  if (!selectedSize) return '^XA\n^XZ';

  const dpi = 203; // Standard thermal printer DPI
  const widthDots = Math.round(selectedSize.width * dpi);
  const heightDots = Math.round(selectedSize.height * dpi);

  let zpl = `^XA\n`;
  zpl += `^PW${widthDots}\n`;
  zpl += `^LL${heightDots}\n`;
  zpl += `^LH0,0\n\n`;

  chunks.forEach((chunk) => {
    const xDots = Math.round((chunk.x / 100) * widthDots);
    const yDots = Math.round((chunk.y / 100) * heightDots);
    const wDots = Math.round((chunk.width / 100) * widthDots);
    const hDots = Math.round((chunk.height / 100) * heightDots);

    zpl += `; ${chunk.label}\n`;

    if (chunk.type === 'text') {
      const value = chunk.isStatic 
        ? chunk.value || chunk.label 
        : `{{${chunk.fieldMapping || 'UNMAPPED'}}}`;
      
      zpl += `^FO${xDots},${yDots}\n`;
      zpl += `^A0N,${Math.min(hDots, 50)},${Math.min(hDots, 50)}\n`;
      zpl += `^FB${wDots},2,0,L,0\n`;
      zpl += `^FD${value}^FS\n\n`;
    } else {
      // Barcode
      const value = chunk.isStatic 
        ? chunk.value || '00000000000000000000' 
        : `{{${chunk.fieldMapping || 'UNMAPPED'}}}`;
      
      const barcodeCmd = {
        code128: 'BC',
        code39: 'B3',
        itf14: 'BI',
        qr: 'BQ',
      }[chunk.barcodeType || 'code128'];

      zpl += `^FO${xDots},${yDots}\n`;
      if (chunk.barcodeType === 'qr') {
        zpl += `^${barcodeCmd}N,2,${Math.min(hDots, 10)}\n`;
      } else {
        zpl += `^${barcodeCmd}N,${hDots},Y,N\n`;
      }
      zpl += `^FD${value}^FS\n\n`;
    }
  });

  zpl += `^XZ`;
  return zpl;
}

export function Step6Generate() {
  const wizard = useWizard();
  const { generatedZPL, setGeneratedZPL, nextStep, prevStep } = wizard;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setGeneratedZPL(generateZPL(wizard));
  }, []);

  const handleRegenerate = () => {
    setGeneratedZPL(generateZPL(wizard));
    toast.success('ZPL regenerated!');
  };

  const handleCopy = async () => {
    if (generatedZPL) {
      await navigator.clipboard.writeText(generatedZPL);
      setCopied(true);
      toast.success('ZPL copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-24">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Generated ZPL Code</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Your label is ready! Preview the ZPL code below.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* ZPL Output */}
        <div className="glass-strong rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <span className="font-mono text-sm text-muted-foreground">label.zpl</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleRegenerate}>
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
          <pre className="p-4 text-sm font-mono text-foreground overflow-auto max-h-[500px] bg-background/50">
            {generatedZPL}
          </pre>
        </div>

        {/* Preview Panel */}
        <div className="glass-strong rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Label Preview</h3>
          
          <div className="aspect-[4/6] bg-card rounded-xl border border-border flex items-center justify-center relative overflow-hidden">
            {wizard.uploadedImage && (
              <img
                src={wizard.uploadedImage}
                alt="Label preview"
                className="absolute inset-0 w-full h-full object-contain opacity-30"
              />
            )}
            <div className="absolute inset-4 border-2 border-dashed border-primary/30 rounded-lg flex items-center justify-center">
              <span className="text-sm text-muted-foreground">
                {wizard.selectedSize?.name} Label
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Context:</span>
              <span className="font-medium">{wizard.selectedContext?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Size:</span>
              <span className="font-medium">{wizard.selectedSize?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Chunks:</span>
              <span className="font-medium">{wizard.chunks.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Dynamic Fields:</span>
              <span className="font-medium">{wizard.chunks.filter(c => !c.isStatic).length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong rounded-full px-6 py-3">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <Button variant="hero" onClick={nextStep}>
          Save Label <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
