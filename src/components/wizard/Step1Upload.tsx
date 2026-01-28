import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { 
  Upload, FileImage, ArrowRight, Info, FileText, 
  Package, Truck, Trash2, RefreshCw, FileCheck 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Step1Upload() {
  const { uploadedImage, setUploadedImage, nextStep } = useWizard();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [setUploadedImage]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    noClick: !!uploadedImage, // Disable click-to-upload on the container if image exists
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
  });

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-[#f5f6f7] -m-6 p-6 animate-in fade-in duration-500">
      
      {/* Header Info Strip */}
      <div className="flex items-center gap-3 bg-[#e7f0f7] border border-[#b0c2d4] p-3 rounded mb-6 shrink-0 shadow-sm">
        <Info className="w-4 h-4 text-[#0064d1]" />
        <span className="text-sm text-[#32363a] font-medium">
          Welcome to the Label Designer. Upload a template to begin defining dynamic fields.
        </span>
      </div>

      <div className="flex flex-1 gap-6 min-h-0">
        
        {/* Left Side: Upload Area (The Focus) */}
        <div className="flex-1 flex flex-col bg-white border border-[#d9d9d9] rounded shadow-sm overflow-hidden">
          <div className="p-3 border-b border-[#eee] bg-[#fbfbfb] flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#6a6d70] uppercase tracking-wider">Document Source</span>
            {uploadedImage && (
              <span className="flex items-center gap-1.5 text-[#107e3e] text-xs font-bold">
                <FileCheck className="w-3.5 h-3.5" /> Ready for processing
              </span>
            )}
          </div>

          <div className="flex-1 p-8 flex flex-col items-center justify-center relative overflow-hidden">
            <div
              {...getRootProps()}
              className={cn(
                "relative w-full h-full max-w-2xl border-2 border-dashed rounded-lg transition-all flex flex-col items-center justify-center",
                isDragActive ? "border-[#0064d1] bg-[#ebf5fe]" : "border-[#d9d9d9] bg-[#fcfcfc]",
                uploadedImage ? "border-solid border-[#eee] bg-white" : "hover:border-[#0064d1] hover:bg-gray-50 cursor-pointer"
              )}
            >
              <input {...getInputProps()} />

              {uploadedImage ? (
                <div className="flex flex-col items-center gap-6 h-full w-full p-4">
                  {/* Image Preview Container */}
                  <div className="flex-1 relative w-full overflow-hidden flex items-center justify-center bg-[#32363a] rounded shadow-inner">
                    <img
                      src={uploadedImage}
                      alt="Uploaded label"
                      className="max-w-full max-h-full object-contain p-2 select-none"
                    />
                  </div>

                  {/* Inline Action Buttons for Replace/Remove */}
                  <div className="flex items-center gap-3 shrink-0 pb-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => { e.stopPropagation(); open(); }}
                      className="border-[#0064d1] text-[#0064d1] hover:bg-[#ebf5fe] h-9"
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-2" /> Replace Image
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => { e.stopPropagation(); setUploadedImage(null); }}
                      className="text-[#d04343] hover:bg-[#fff0f0] hover:text-[#d04343] h-9"
                    >
                      <Trash2 className="w-3.5 h-3.5 mr-2" /> Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-[#eff4f9] flex items-center justify-center mb-6">
                    <Upload className="w-10 h-10 text-[#0064d1]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#32363a] mb-2">Drop template here</h3>
                  <p className="text-sm text-[#6a6d70] max-w-xs leading-relaxed">
                    Drag and drop your label file (PNG, JPG, PDF) or click to browse your local files.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Supported Types & Stats */}
        <div className="w-80 flex flex-col gap-6 shrink-0">
          
          {/* Supported Types Card */}
          <div className="bg-white border border-[#d9d9d9] rounded shadow-sm">
            <div className="p-3 border-b border-[#eee] bg-[#fbfbfb]">
              <span className="text-[11px] font-bold text-[#6a6d70] uppercase tracking-wider">Classification</span>
            </div>
            <div className="p-4 space-y-4">
              {[
                { icon: Package, title: 'Delivery Labels', desc: 'Outbound & packing lists' },
                { icon: FileText, title: 'Pallet Labels', desc: 'SSCC & handling units' },
                { icon: Truck, title: 'Carrier Labels', desc: 'Shipping & tracking' },
              ].map((type) => (
                <div key={type.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#f5f6f7] border border-[#eee] flex items-center justify-center shrink-0">
                    <type.icon className="w-5 h-5 text-[#0064d1]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#32363a] truncate">{type.title}</p>
                    <p className="text-[11px] text-[#6a6d70] line-clamp-1">{type.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines Card */}
          <div className="bg-[#eff4f9] border border-[#b0c2d4] rounded p-4">
            <h4 className="text-[11px] font-bold text-[#0064d1] uppercase tracking-wider mb-3">Guidelines</h4>
            <ul className="text-[11px] text-[#32363a] space-y-2.5">
              <li className="flex gap-2">
                <span className="text-[#0064d1] font-bold">•</span>
                Use high-resolution images for better OCR accuracy.
              </li>
              <li className="flex gap-2">
                <span className="text-[#0064d1] font-bold">•</span>
                Ensure barcodes are flat and clearly visible.
              </li>
              <li className="flex gap-2">
                <span className="text-[#0064d1] font-bold">•</span>
                Template must be in portrait orientation.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* SAP Fiori Footer Action Bar */}
      <div className="mt-6 pt-4 border-t border-[#d9d9d9] flex items-center justify-between shrink-0">
        <div>
          {!uploadedImage && (
            <span className="text-xs text-[#d04343] font-medium flex items-center gap-1">
               Waiting for document upload...
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Button 
            disabled={!uploadedImage} 
            onClick={nextStep}
            className={cn(
              "px-10 font-bold text-xs h-10 transition-all",
              uploadedImage ? "bg-[#0064d1] hover:bg-[#0051a8] shadow-md shadow-blue-100" : "bg-gray-300"
            )}
          >
            CONTINUE TO DESIGN <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}