import { useState, useRef, useEffect } from 'react';
import { useWizard, LabelChunk } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Trash2, Type, Barcode, Move, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

const generateId = () => Math.random().toString(36).substr(2, 9);

export function Step2Identify() {
  const { uploadedImage, chunks, setChunks, addChunk, removeChunk, updateChunk, nextStep, prevStep } = useWizard();
  const [selectedChunk, setSelectedChunk] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null);
  const [drawMode, setDrawMode] = useState<'text' | 'barcode'>('text');
  const canvasRef = useRef<HTMLDivElement>(null);

  // Auto-detect sample chunks on mount
  useEffect(() => {
    if (uploadedImage && chunks.length === 0) {
      const sampleChunks: LabelChunk[] = [
        { id: generateId(), type: 'text', x: 5, y: 3, width: 30, height: 12, label: 'FROM', isStatic: true, value: 'FROM:' },
        { id: generateId(), type: 'text', x: 5, y: 15, width: 30, height: 20, label: 'Ship From Address', isStatic: false },
        { id: generateId(), type: 'text', x: 50, y: 3, width: 45, height: 12, label: 'TO', isStatic: true, value: 'TO:' },
        { id: generateId(), type: 'text', x: 50, y: 15, width: 45, height: 20, label: 'Ship To Address', isStatic: false },
        { id: generateId(), type: 'barcode', x: 5, y: 38, width: 35, height: 10, label: 'Ship To Post', isStatic: false, barcodeType: 'code128' },
        { id: generateId(), type: 'text', x: 50, y: 38, width: 20, height: 8, label: 'Carrier', isStatic: true, value: 'CARRIER' },
        { id: generateId(), type: 'text', x: 70, y: 38, width: 25, height: 15, label: 'Carrier Code', isStatic: false },
        { id: generateId(), type: 'text', x: 5, y: 52, width: 90, height: 8, label: 'PO#', isStatic: true, value: 'PO#' },
        { id: generateId(), type: 'text', x: 5, y: 60, width: 90, height: 12, label: 'Purchase Order', isStatic: false },
        { id: generateId(), type: 'text', x: 5, y: 75, width: 90, height: 8, label: 'FOR', isStatic: true, value: 'FOR' },
        { id: generateId(), type: 'text', x: 5, y: 83, width: 90, height: 8, label: 'Pallet Info', isStatic: false },
        { id: generateId(), type: 'barcode', x: 5, y: 92, width: 90, height: 15, label: 'SSCC-18', isStatic: false, barcodeType: 'code128' },
      ];
      setChunks(sampleChunks);
    }
  }, [uploadedImage, chunks.length, setChunks]);

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setIsDrawing(true);
    setDrawStart({ x, y });
  };

  const handleCanvasMouseUp = (e: React.MouseEvent) => {
    if (!isDrawing || !drawStart || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const endX = ((e.clientX - rect.left) / rect.width) * 100;
    const endY = ((e.clientY - rect.top) / rect.height) * 100;

    const width = Math.abs(endX - drawStart.x);
    const height = Math.abs(endY - drawStart.y);

    if (width > 3 && height > 3) {
      const newChunk: LabelChunk = {
        id: generateId(),
        type: drawMode,
        x: Math.min(drawStart.x, endX),
        y: Math.min(drawStart.y, endY),
        width,
        height,
        label: `New ${drawMode === 'text' ? 'Text' : 'Barcode'}`,
        isStatic: false,
        barcodeType: drawMode === 'barcode' ? 'code128' : undefined,
      };
      addChunk(newChunk);
      setSelectedChunk(newChunk.id);
    }

    setIsDrawing(false);
    setDrawStart(null);
  };

  const selectedChunkData = chunks.find(c => c.id === selectedChunk);

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-fade-in">
      {/* Canvas Area */}
      <div className="flex-1">
        {/* Toolbar */}
        <div className="fiori-section mb-4">
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Draw Mode:</span>
              <div className="flex border border-border rounded-md overflow-hidden">
                <button
                  onClick={() => setDrawMode('text')}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 text-sm transition-colors',
                    drawMode === 'text'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background text-foreground hover:bg-muted'
                  )}
                >
                  <Type className="w-4 h-4" /> Text
                </button>
                <button
                  onClick={() => setDrawMode('barcode')}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 text-sm transition-colors border-l border-border',
                    drawMode === 'barcode'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background text-foreground hover:bg-muted'
                  )}
                >
                  <Barcode className="w-4 h-4" /> Barcode
                </button>
              </div>
            </div>
            <span className="fiori-badge fiori-badge-info">
              {chunks.length} elements identified
            </span>
          </div>
        </div>

        {/* Canvas */}
        <div className="fiori-section">
          <div className="fiori-section-header">Label Preview</div>
          <div className="p-4">
            <div
              ref={canvasRef}
              className="relative w-full aspect-[4/6] bg-white rounded border border-border overflow-hidden cursor-crosshair shadow-fiori"
              onMouseDown={handleCanvasMouseDown}
              onMouseUp={handleCanvasMouseUp}
            >
              {uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="Label template"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              )}

              {/* Detected chunks overlay */}
              {chunks.map((chunk) => (
                <div
                  key={chunk.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedChunk(chunk.id);
                  }}
                  className={cn(
                    'absolute border-2 rounded-sm cursor-pointer transition-all duration-200',
                    chunk.type === 'text' 
                      ? 'border-primary/60 bg-primary/10' 
                      : 'border-fiori-orange/60 bg-fiori-orange/10',
                    selectedChunk === chunk.id && 'border-primary ring-2 ring-primary/30 shadow-fiori-md'
                  )}
                  style={{
                    left: `${chunk.x}%`,
                    top: `${chunk.y}%`,
                    width: `${chunk.width}%`,
                    height: `${chunk.height}%`,
                  }}
                >
                  <div className="absolute -top-5 left-0 text-xs px-1.5 py-0.5 rounded bg-card border border-border text-foreground whitespace-nowrap shadow-fiori-sm">
                    {chunk.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3 text-center">
              Click and drag to draw new regions. Click a region to edit.
            </p>
          </div>
        </div>
      </div>

      {/* Properties Panel */}
      <div className="w-full lg:w-80">
        <div className="fiori-section">
          <div className="fiori-section-header">Element Properties</div>
          <div className="p-4">
            {selectedChunkData ? (
              <div className="space-y-4">
                <div className="fiori-form-group">
                  <label className="fiori-form-label">Label</label>
                  <input
                    type="text"
                    value={selectedChunkData.label}
                    onChange={(e) => updateChunk(selectedChunkData.id, { label: e.target.value })}
                    className="fiori-form-field"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="fiori-form-group">
                    <label className="fiori-form-label">X Position</label>
                    <div className="text-sm bg-muted px-3 py-2 rounded-md">
                      {selectedChunkData.x.toFixed(1)}%
                    </div>
                  </div>
                  <div className="fiori-form-group">
                    <label className="fiori-form-label">Y Position</label>
                    <div className="text-sm bg-muted px-3 py-2 rounded-md">
                      {selectedChunkData.y.toFixed(1)}%
                    </div>
                  </div>
                  <div className="fiori-form-group">
                    <label className="fiori-form-label">Width</label>
                    <div className="text-sm bg-muted px-3 py-2 rounded-md">
                      {selectedChunkData.width.toFixed(1)}%
                    </div>
                  </div>
                  <div className="fiori-form-group">
                    <label className="fiori-form-label">Height</label>
                    <div className="text-sm bg-muted px-3 py-2 rounded-md">
                      {selectedChunkData.height.toFixed(1)}%
                    </div>
                  </div>
                </div>

                <div className="fiori-form-group">
                  <label className="fiori-form-label">Type</label>
                  <div className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium',
                    selectedChunkData.type === 'text' 
                      ? 'bg-emphasis-1 text-primary' 
                      : 'bg-[hsl(38,90%,95%)] text-fiori-orange'
                  )}>
                    {selectedChunkData.type === 'text' ? <Type className="w-4 h-4" /> : <Barcode className="w-4 h-4" />}
                    {selectedChunkData.type === 'text' ? 'Text Block' : 'Barcode'}
                  </div>
                </div>

                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    removeChunk(selectedChunkData.id);
                    setSelectedChunk(null);
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-1" /> Delete Element
                </Button>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Move className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Select an element to view properties</p>
              </div>
            )}
          </div>
        </div>

        {/* All Elements List */}
        <div className="fiori-section mt-4">
          <div className="fiori-section-header">All Elements ({chunks.length})</div>
          <div className="p-2 max-h-60 overflow-y-auto">
            {chunks.map((chunk) => (
              <button
                key={chunk.id}
                onClick={() => setSelectedChunk(chunk.id)}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-2 rounded text-left text-sm transition-colors',
                  selectedChunk === chunk.id 
                    ? 'bg-emphasis-1 text-primary' 
                    : 'hover:bg-muted'
                )}
              >
                {chunk.type === 'text' ? <Type className="w-3 h-3" /> : <Barcode className="w-3 h-3" />}
                <span className="truncate">{chunk.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 z-40">
        <div className="container flex items-center justify-between">
          <Button variant="outline" onClick={prevStep}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Info className="w-4 h-4" />
            {chunks.length} elements identified
          </div>
          <Button onClick={nextStep}>
            Continue <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
