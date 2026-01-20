import { useEffect, useState } from 'react';
import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Copy, RefreshCw, Check, Info, FileCode } from 'lucide-react';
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
    <div className="max-w-5xl mx-auto animate-fade-in pb-20">
      {/* Info Message */}
      <div className="fiori-message-strip fiori-message-success mb-6">
        <Check className="w-4 h-4 flex-shrink-0" />
        <span>ZPL code generated successfully! Review the output below.</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* ZPL Output */}
        <div className="fiori-section">
          <div className="fiori-section-header flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4" />
              <span>Generated ZPL</span>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" onClick={handleRegenerate}>
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
          <pre className="p-4 text-sm font-mono text-foreground overflow-auto max-h-[500px] bg-muted/30">
            {generatedZPL}
          </pre>
        </div>

        {/* Preview Panel */}
        <div className="fiori-section">
          <div className="fiori-section-header">Label Summary</div>
          <div className="p-4">
            <div className="aspect-[4/6] bg-white rounded border border-border flex items-center justify-center relative overflow-hidden mb-4 shadow-fiori">
              {wizard.uploadedImage && (
                <img
                  src={wizard.uploadedImage}
                  alt="Label preview"
                  className="absolute inset-0 w-full h-full object-contain opacity-30"
                />
              )}
              <div className="absolute inset-4 border-2 border-dashed border-primary/30 rounded flex items-center justify-center">
                <span className="text-sm text-muted-foreground bg-card px-2 py-1 rounded">
                  {wizard.selectedSize?.name}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm py-2 border-b border-border">
                <span className="text-muted-foreground">Context</span>
                <span className="font-medium text-foreground">{wizard.selectedContext?.name}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border">
                <span className="text-muted-foreground">Label Size</span>
                <span className="font-medium text-foreground">{wizard.selectedSize?.name}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-border">
                <span className="text-muted-foreground">Total Elements</span>
                <span className="font-medium text-foreground">{wizard.chunks.length}</span>
              </div>
              <div className="flex justify-between text-sm py-2">
                <span className="text-muted-foreground">Dynamic Fields</span>
                <span className="font-medium text-foreground">{wizard.chunks.filter(c => !c.isStatic).length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 z-40">
        <div className="container flex items-center justify-between">
          <Button variant="outline" onClick={prevStep}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button onClick={nextStep}>
            Save Label <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
