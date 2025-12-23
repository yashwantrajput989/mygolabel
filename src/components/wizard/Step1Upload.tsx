import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { Upload, FileImage, ArrowRight } from 'lucide-react';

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
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Upload Your Label Template</span>
        </h2>
        <p className="text-muted-foreground max-w-md">
          Start with what you already have. We'll analyze your label and help you make it dynamic.
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`
          relative w-full max-w-2xl aspect-video rounded-2xl border-2 border-dashed 
          transition-all duration-300 cursor-pointer overflow-hidden
          ${isDragActive 
            ? 'border-primary bg-primary/10 glow-primary' 
            : 'border-border hover:border-primary/50 hover:bg-secondary/30'
          }
        `}
      >
        <input {...getInputProps()} />
        
        {uploadedImage ? (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <img
              src={uploadedImage}
              alt="Uploaded label"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
              <p className="text-sm text-muted-foreground">Click or drag to replace</p>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
            <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center">
              {isDragActive ? (
                <FileImage className="w-10 h-10 text-primary animate-pulse" />
              ) : (
                <Upload className="w-10 h-10 text-muted-foreground" />
              )}
            </div>
            <div className="text-center">
              <p className="text-lg font-medium mb-1">
                {isDragActive ? 'Drop your label here' : 'Drag & drop your label template'}
              </p>
              <p className="text-sm text-muted-foreground">
                Supports PNG, JPEG, and PDF files
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex gap-4">
        {uploadedImage && (
          <>
            <Button
              variant="outline"
              onClick={() => setUploadedImage(null)}
            >
              Remove
            </Button>
            <Button variant="hero" size="lg" onClick={nextStep}>
              Continue to Identify Elements
              <ArrowRight className="w-5 h-5" />
            </Button>
          </>
        )}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
        {['Delivery Labels', 'Pallet Labels', 'SSCC Labels'].map((type) => (
          <div key={type} className="glass rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground">{type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
