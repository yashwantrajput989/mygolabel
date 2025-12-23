import { useState } from 'react';
import { useWizard } from '@/context/WizardContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export function Step7Save() {
  const { labelName, setLabelName, selectedContext, selectedSize, chunks, reset, prevStep } = useWizard();
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    if (!labelName.trim()) {
      toast.error('Please enter a label name');
      return;
    }

    // Simulate save
    setIsSaved(true);
    toast.success('Label saved successfully!');
  };

  if (isSaved) {
    return (
      <div className="max-w-2xl mx-auto animate-fade-in text-center py-16">
        <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6 glow-primary">
          <CheckCircle2 className="w-12 h-12 text-success" />
        </div>
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Label Saved!</span>
        </h2>
        <p className="text-muted-foreground mb-8">
          Your label "{labelName}" has been saved and is ready for use.
        </p>

        <div className="glass-strong rounded-2xl p-6 text-left mb-8">
          <h3 className="font-semibold mb-4">Label Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Label ID:</span>
              <span className="font-mono">{Math.random().toString(36).substr(2, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span>{labelName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Context:</span>
              <span>{selectedContext?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Size:</span>
              <span>{selectedSize?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Fields:</span>
              <span>{chunks.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Version:</span>
              <span>1.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created:</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <Button variant="hero" size="lg" onClick={reset}>
          <Sparkles className="w-5 h-5 mr-2" />
          Create Another Label
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in pb-24">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">
          <span className="gradient-text">Save Your Label</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Give your label a name and save it for reuse and automation.
        </p>
      </div>

      <div className="glass-strong rounded-2xl p-6 mb-6">
        <label className="block text-sm font-medium mb-2">Label Name</label>
        <input
          type="text"
          value={labelName}
          onChange={(e) => setLabelName(e.target.value)}
          placeholder="e.g., Standard Shipping Label"
          className="w-full px-4 py-3 bg-input rounded-xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-lg"
        />
      </div>

      <div className="glass-strong rounded-2xl p-6">
        <h3 className="font-semibold mb-4">Label Configuration</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Context</span>
            <span className="font-medium">{selectedContext?.name || 'Not selected'}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Label Size</span>
            <span className="font-medium">{selectedSize?.name || 'Not selected'}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Total Chunks</span>
            <span className="font-medium">{chunks.length}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Static Fields</span>
            <span className="font-medium">{chunks.filter(c => c.isStatic).length}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Dynamic Fields</span>
            <span className="font-medium">{chunks.filter(c => !c.isStatic).length}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong rounded-full px-6 py-3">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <Button variant="outline" onClick={reset}>
          <RotateCcw className="w-4 h-4 mr-1" /> Start Over
        </Button>
        <Button variant="hero" onClick={handleSave} disabled={!labelName.trim()}>
          <Save className="w-4 h-4 mr-1" /> Save Label
        </Button>
      </div>
    </div>
  );
}
