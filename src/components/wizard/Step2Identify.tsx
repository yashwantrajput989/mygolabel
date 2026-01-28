import { useState, useRef, useEffect } from 'react';
import { useWizard, LabelChunk } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, ArrowRight, Trash2, Type, Barcode, 
  Layers, Settings2, Info, Plus, MousePointer2 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const generateId = () => Math.random().toString(36).substr(2, 9);

export function Step2Identify() {
  const { uploadedImage, chunks, setChunks, addChunk, removeChunk, updateChunk, nextStep, prevStep } = useWizard();
  const [selectedChunk, setSelectedChunk] = useState<string | null>(null);
  
  // Drawing State
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null);
  const [currentMouse, setCurrentMouse] = useState<{ x: number; y: number } | null>(null);
  const [drawMode, setDrawMode] = useState<'text' | 'barcode'>('text');
  
  const canvasRef = useRef<HTMLDivElement>(null);

  // Auto-detect sample chunks on mount if empty
  useEffect(() => {
    if (uploadedImage && chunks.length === 0) {
      const sampleChunks: LabelChunk[] = [
        { id: generateId(), type: 'text', x: 5, y: 5, width: 40, height: 10, label: 'Sender_Info', isStatic: false },
        { id: generateId(), type: 'barcode', x: 5, y: 80, width: 90, height: 15, label: 'Main_Tracking_Barcode', isStatic: false, barcodeType: 'code128' },
      ];
      setChunks(sampleChunks);
    }
  }, [uploadedImage, chunks.length, setChunks]);

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (!canvasRef.current) return;
    
    // Crucial: Stop browser from dragging the image
    e.preventDefault(); 

    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setIsDrawing(true);
    setDrawStart({ x, y });
    setCurrentMouse({ x, y });
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCurrentMouse({ x, y });
  };

  const handleCanvasMouseUp = (e: React.MouseEvent) => {
    if (!isDrawing || !drawStart || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const endX = ((e.clientX - rect.left) / rect.width) * 100;
    const endY = ((e.clientY - rect.top) / rect.height) * 100;

    const width = Math.abs(endX - drawStart.x);
    const height = Math.abs(endY - drawStart.y);

    if (width > 0.5 && height > 0.5) {
      const newChunk: LabelChunk = {
        id: generateId(),
        type: drawMode,
        x: Math.min(drawStart.x, endX),
        y: Math.min(drawStart.y, endY),
        width,
        height,
        label: `Field_${chunks.length + 1}`,
        isStatic: false,
        barcodeType: drawMode === 'barcode' ? 'code128' : undefined,
      };
      addChunk(newChunk);
      setSelectedChunk(newChunk.id);
    }
    
    setIsDrawing(false);
    setDrawStart(null);
    setCurrentMouse(null);
  };

  const selectedChunkData = chunks.find(c => c.id === selectedChunk);

  // Calculate temporary preview box style
  const getPreviewStyle = () => {
    if (!drawStart || !currentMouse) return {};
    return {
      left: `${Math.min(drawStart.x, currentMouse.x)}%`,
      top: `${Math.min(drawStart.y, currentMouse.y)}%`,
      width: `${Math.abs(currentMouse.x - drawStart.x)}%`,
      height: `${Math.abs(currentMouse.y - drawStart.y)}%`,
    };
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] overflow-hidden bg-[#f5f6f7] -m-6 p-6 font-sans">
      
      {/* SAP Shell Bar */}
      <div className="flex items-center justify-between mb-4 bg-white p-2 px-4 rounded shadow-sm border border-[#d9d9d9] shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#0064d1] p-1.5 rounded text-white">
            <MousePointer2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#32363a] leading-none">Template Identification</h2>
            <p className="text-[11px] text-[#6a6d70] mt-1">Define data regions on the uploaded document</p>
          </div>
          <div className="h-8 w-px bg-gray-200 mx-2" />
          <div className="flex bg-[#eff4f9] p-1 rounded border border-[#b0c2d4]">
            <button
              onClick={() => setDrawMode('text')}
              className={cn(
                "px-4 py-1.5 rounded-sm text-xs font-bold transition-all flex items-center gap-2",
                drawMode === 'text' ? "bg-white text-[#0064d1] shadow-sm" : "text-[#555] hover:bg-white/50"
              )}
            >
              <Type className="w-3.5 h-3.5" /> TEXT
            </button>
            <button
              onClick={() => setDrawMode('barcode')}
              className={cn(
                "px-4 py-1.5 rounded-sm text-xs font-bold transition-all flex items-center gap-2",
                drawMode === 'barcode' ? "bg-white text-[#0064d1] shadow-sm" : "text-[#555] hover:bg-white/50"
              )}
            >
              <Barcode className="w-3.5 h-3.5" /> BARCODE
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Total Elements</p>
            <p className="text-sm font-bold text-[#0064d1]">{chunks.length}</p>
          </div>
        </div>
      </div>

      {/* Main Workbench Area */}
      <div className="flex gap-4 flex-1 min-h-0">
        
        {/* Left Sidebar: Layers */}
        <div className="w-64 bg-white border border-[#d9d9d9] rounded flex flex-col shadow-sm shrink-0">
          <div className="p-3 border-b border-[#eee] bg-[#fbfbfb] flex items-center justify-between">
            <span className="flex items-center gap-2 font-bold text-[11px] text-[#6a6d70] uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-[#0064d1]" /> Elements
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-[#fcfcfc]">
            {chunks.map((chunk) => (
              <button
                key={chunk.id}
                onClick={() => setSelectedChunk(chunk.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded text-left text-sm transition-all border",
                  selectedChunk === chunk.id 
                    ? "bg-[#ebf5fe] border-[#b1d4f7] text-[#0064d1] shadow-sm" 
                    : "bg-white border-transparent hover:border-gray-200 text-[#32363a]"
                )}
              >
                {chunk.type === 'text' ? <Type className="w-4 h-4 opacity-40" /> : <Barcode className="w-4 h-4 opacity-40" />}
                <span className="truncate flex-1 font-medium">{chunk.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Canvas Area */}
        <div className="flex-1 bg-[#2b2d2e] rounded border border-[#1a1c1e] overflow-hidden relative flex flex-col shadow-inner">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          <div className="flex-1 relative flex items-center justify-center p-6 overflow-hidden">
            <div 
              ref={canvasRef}
              className="relative max-h-full aspect-[4/6] bg-white shadow-[0_0_40px_rgba(0,0,0,0.4)] cursor-crosshair select-none overflow-hidden"
              onMouseDown={handleCanvasMouseDown}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onDragStart={(e) => e.preventDefault()}
            >
              {uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="Label template"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none select-none"
                />
              )}

              {/* Draw Preview Box */}
              {isDrawing && (
                <div 
                  className={cn(
                    "absolute border-2 border-dashed z-50 pointer-events-none",
                    drawMode === 'text' ? "border-[#0064d1] bg-[#0064d1]/5" : "border-[#d04343] bg-[#d04343]/5"
                  )}
                  style={getPreviewStyle()}
                />
              )}
              
              {/* Saved Annotations */}
              {chunks.map((chunk) => (
                <div
                  key={chunk.id}
                  onClick={(e) => { e.stopPropagation(); setSelectedChunk(chunk.id); }}
                  className={cn(
                    'absolute border-2 transition-all cursor-pointer z-20',
                    chunk.type === 'text' ? 'border-[#0064d1] bg-[#0064d1]/10' : 'border-[#d04343] bg-[#d04343]/10',
                    selectedChunk === chunk.id && 'ring-2 ring-[#0064d1] ring-offset-2 z-30'
                  )}
                  style={{ left: `${chunk.x}%`, top: `${chunk.y}%`, width: `${chunk.width}%`, height: `${chunk.height}%` }}
                >
                   <div className={cn(
                     "absolute -top-6 left-0 text-white text-[9px] px-2 py-0.5 rounded font-bold whitespace-nowrap shadow-md",
                     selectedChunk === chunk.id ? "bg-[#0064d1]" : "bg-[#32363a]"
                   )}>
                    {chunk.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Properties */}
        <div className="w-80 bg-white border border-[#d9d9d9] rounded flex flex-col shadow-sm shrink-0">
          <div className="p-3 border-b border-[#eee] bg-[#fbfbfb] flex items-center gap-2 font-bold text-[11px] text-[#6a6d70] uppercase tracking-wider">
            <Settings2 className="w-3.5 h-3.5 text-[#0064d1]" /> Configuration
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {selectedChunkData ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#6a6d70] uppercase tracking-tight">Element Label</label>
                  <input
                    type="text"
                    value={selectedChunkData.label}
                    onChange={(e) => updateChunk(selectedChunkData.id, { label: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#d9d9d9] rounded text-sm focus:border-[#0064d1] focus:ring-1 focus:ring-[#0064d1] transition-all outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-[#f8f9fa] rounded border border-[#eee]">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Width</label>
                    <p className="text-xs font-mono text-gray-600">{selectedChunkData.width.toFixed(1)}%</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Height</label>
                    <p className="text-xs font-mono text-gray-600">{selectedChunkData.height.toFixed(1)}%</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-[#d04343] hover:bg-[#fff0f0] hover:text-[#d04343] font-bold text-xs"
                    onClick={() => {
                      removeChunk(selectedChunkData.id);
                      setSelectedChunk(null);
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-2" /> DELETE ELEMENT
                  </Button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 border border-dashed border-gray-200">
                    <Plus className="w-5 h-5 text-gray-300" />
                </div>
                <p className="text-xs font-medium text-gray-400">Select an element to edit properties or draw a new one</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fiori Action Bar */}
      <div className="mt-4 pt-4 flex items-center justify-between border-t border-[#d9d9d9] shrink-0">
        <Button 
          variant="outline" 
          onClick={prevStep} 
          className="border-[#0064d1] text-[#0064d1] hover:bg-[#ebf5fe] text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> CANCEL
        </Button>
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[11px] text-[#6a6d70] bg-white px-3 py-1.5 rounded border border-gray-200 shadow-sm">
                <Info className="w-3.5 h-3.5 text-[#0064d1]" />
                <span>Identification scales dynamically to 100% of the original document resolution.</span>
            </div>
            <Button 
              onClick={nextStep} 
              className="bg-[#0064d1] hover:bg-[#0051a8] px-8 text-xs font-bold shadow-md shadow-blue-200"
            >
                SAVE & CONTINUE <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
        </div>
      </div>
    </div>
  );
}