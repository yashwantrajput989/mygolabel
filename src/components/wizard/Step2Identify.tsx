import { useState, useRef, useEffect } from 'react';
import { useWizard, LabelChunk } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Plus, Trash2, Type, Barcode, Move } from 'lucide-react';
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
    <div className="flex flex-col lg:flex-row gap-6 min-h-[70vh] animate-fade-in">
      {/* Canvas Area */}
      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Identify Label Elements</h2>
          <div className="flex gap-2">
            <Button
              variant={drawMode === 'text' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDrawMode('text')}
            >
              <Type className="w-4 h-4 mr-1" /> Text
            </Button>
            <Button
              variant={drawMode === 'barcode' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDrawMode('barcode')}
            >
              <Barcode className="w-4 h-4 mr-1" /> Barcode
            </Button>
          </div>
        </div>

        <div
          ref={canvasRef}
          className="relative w-full aspect-[4/6] bg-card rounded-xl border border-border overflow-hidden cursor-crosshair"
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
                'absolute border-2 rounded cursor-pointer transition-all duration-200',
                chunk.type === 'text' 
                  ? 'border-primary/70 bg-primary/10' 
                  : 'border-warning/70 bg-warning/10',
                selectedChunk === chunk.id && 'border-primary glow-primary-sm ring-2 ring-primary/30'
              )}
              style={{
                left: `${chunk.x}%`,
                top: `${chunk.y}%`,
                width: `${chunk.width}%`,
                height: `${chunk.height}%`,
              }}
            >
              <div className="absolute -top-6 left-0 text-xs font-mono px-1.5 py-0.5 rounded bg-card text-foreground whitespace-nowrap">
                {chunk.label}
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm text-muted-foreground mt-3 text-center">
          Click and drag to draw new regions. Click a region to edit.
        </p>
      </div>

      {/* Properties Panel */}
      <div className="w-full lg:w-80 glass-strong rounded-2xl p-5">
        <h3 className="text-lg font-semibold mb-4">Chunk Properties</h3>

        {selectedChunkData ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Label</label>
              <input
                type="text"
                value={selectedChunkData.label}
                onChange={(e) => updateChunk(selectedChunkData.id, { label: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-input rounded-lg border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-muted-foreground">X Position</label>
                <div className="font-mono text-sm bg-secondary px-3 py-2 rounded-lg mt-1">
                  {selectedChunkData.x.toFixed(1)}%
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Y Position</label>
                <div className="font-mono text-sm bg-secondary px-3 py-2 rounded-lg mt-1">
                  {selectedChunkData.y.toFixed(1)}%
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Width</label>
                <div className="font-mono text-sm bg-secondary px-3 py-2 rounded-lg mt-1">
                  {selectedChunkData.width.toFixed(1)}%
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Height</label>
                <div className="font-mono text-sm bg-secondary px-3 py-2 rounded-lg mt-1">
                  {selectedChunkData.height.toFixed(1)}%
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Type</label>
              <div className={cn(
                'flex items-center gap-2 mt-1 px-3 py-2 rounded-lg text-sm font-medium',
                selectedChunkData.type === 'text' ? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'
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
              <Trash2 className="w-4 h-4 mr-1" /> Delete Chunk
            </Button>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <Move className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>Select a chunk to view its properties</p>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="text-sm font-medium mb-3">All Chunks ({chunks.length})</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {chunks.map((chunk) => (
              <button
                key={chunk.id}
                onClick={() => setSelectedChunk(chunk.id)}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors',
                  selectedChunk === chunk.id ? 'bg-primary/20 text-primary' : 'bg-secondary hover:bg-secondary/80'
                )}
              >
                {chunk.type === 'text' ? <Type className="w-3 h-3" /> : <Barcode className="w-3 h-3" />}
                {chunk.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong rounded-full px-6 py-3">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <Button variant="hero" onClick={nextStep}>
          Configure Fields <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
