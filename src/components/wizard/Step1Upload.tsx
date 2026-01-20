import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { Upload, FileImage, ArrowRight, Info, FileText, Package, Truck } from 'lucide-react';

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

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
  });

  return (
    <div className="max-w-4xl mx-auto animate-slide-up">
      {/* Info Message Strip */}
      <div className="fiori-message-strip fiori-message-info mb-6">
        <Info className="w-4 h-4 flex-shrink-0" />
        <span>Upload an existing label template to get started. We'll help you identify elements and make them dynamic.</span>
      </div>

      {/* Main Upload Card */}
      <div className="fiori-section">
        <div className="fiori-section-header">
          Upload Label Template
        </div>
        <div className="fiori-section-content">
          <div
            {...getRootProps()}
            className={`
              relative w-full aspect-[16/9] rounded-lg border-2 border-dashed 
              transition-all duration-200 cursor-pointer
              ${isDragActive 
                ? 'border-primary bg-emphasis-1' 
                : 'border-border hover:border-primary/50 hover:bg-muted/50'
              }
            `}
          >
            <input {...getInputProps()} />
            
            {uploadedImage ? (
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <img
                  src={uploadedImage}
                  alt="Uploaded label"
                  className="max-w-full max-h-full object-contain rounded shadow-fiori-md"
                />
                <div className="absolute inset-0 bg-foreground/5 opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4 rounded-lg">
                  <span className="text-sm text-muted-foreground bg-card px-3 py-1.5 rounded shadow-fiori">
                    Click or drag to replace
                  </span>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                <div className="w-16 h-16 rounded-full bg-emphasis-1 flex items-center justify-center">
                  {isDragActive ? (
                    <FileImage className="w-8 h-8 text-primary" />
                  ) : (
                    <Upload className="w-8 h-8 text-primary" />
                  )}
                </div>
                <div className="text-center">
                  <p className="text-base font-medium text-foreground mb-1">
                    {isDragActive ? 'Drop your label here' : 'Drag and drop your label template'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    or click to browse • PNG, JPEG, PDF supported
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Supported Label Types */}
      <div className="fiori-section mt-6">
        <div className="fiori-section-header">
          Supported Label Types
        </div>
        <div className="fiori-section-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Package, title: 'Delivery Labels', desc: 'Outbound delivery, packing lists' },
              { icon: FileText, title: 'Pallet Labels', desc: 'SSCC, handling unit labels' },
              { icon: Truck, title: 'Carrier Labels', desc: 'Shipping, tracking labels' },
            ].map((type) => (
              <div key={type.title} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="w-10 h-10 rounded-lg bg-emphasis-1 flex items-center justify-center flex-shrink-0">
                  <type.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{type.title}</p>
                  <p className="text-xs text-muted-foreground">{type.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-border">
        {uploadedImage && (
          <>
            <Button
              variant="outline"
              onClick={() => setUploadedImage(null)}
            >
              Remove
            </Button>
            <Button onClick={nextStep}>
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </>
        )}
        {!uploadedImage && (
          <p className="text-sm text-muted-foreground">
            Upload a label to continue
          </p>
        )}
      </div>
    </div>
  );
}
