import { createContext, useContext, useState, ReactNode } from 'react';

export type LabelChunk = {
  id: string;
  type: 'text' | 'barcode';
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  value?: string;
  isStatic: boolean;
  fieldMapping?: string;
  barcodeType?: 'code128' | 'code39' | 'itf14' | 'qr';
};

export type LabelContext = {
  id: string;
  name: string;
  entity: string;
  fields: { name: string; type: string; path: string }[];
};

export type LabelSize = {
  id: string;
  name: string;
  width: number;
  height: number;
};

export type WizardStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface WizardState {
  currentStep: WizardStep;
  uploadedImage: string | null;
  chunks: LabelChunk[];
  selectedContext: LabelContext | null;
  selectedSize: LabelSize | null;
  labelName: string;
  generatedZPL: string | null;
}

interface WizardContextType extends WizardState {
  setStep: (step: WizardStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  setUploadedImage: (image: string | null) => void;
  setChunks: (chunks: LabelChunk[]) => void;
  addChunk: (chunk: LabelChunk) => void;
  updateChunk: (id: string, updates: Partial<LabelChunk>) => void;
  removeChunk: (id: string) => void;
  setSelectedContext: (context: LabelContext | null) => void;
  setSelectedSize: (size: LabelSize | null) => void;
  setLabelName: (name: string) => void;
  setGeneratedZPL: (zpl: string | null) => void;
  reset: () => void;
}

const initialState: WizardState = {
  currentStep: 1,
  uploadedImage: null,
  chunks: [],
  selectedContext: null,
  selectedSize: null,
  labelName: '',
  generatedZPL: null,
};

const WizardContext = createContext<WizardContextType | undefined>(undefined);

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WizardState>(initialState);

  const setStep = (step: WizardStep) => {
    setState(prev => ({ ...prev, currentStep: step }));
  };

  const nextStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, 7) as WizardStep,
    }));
  };

  const prevStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1) as WizardStep,
    }));
  };

  const setUploadedImage = (image: string | null) => {
    setState(prev => ({ ...prev, uploadedImage: image }));
  };

  const setChunks = (chunks: LabelChunk[]) => {
    setState(prev => ({ ...prev, chunks }));
  };

  const addChunk = (chunk: LabelChunk) => {
    setState(prev => ({ ...prev, chunks: [...prev.chunks, chunk] }));
  };

  const updateChunk = (id: string, updates: Partial<LabelChunk>) => {
    setState(prev => ({
      ...prev,
      chunks: prev.chunks.map(c => (c.id === id ? { ...c, ...updates } : c)),
    }));
  };

  const removeChunk = (id: string) => {
    setState(prev => ({
      ...prev,
      chunks: prev.chunks.filter(c => c.id !== id),
    }));
  };

  const setSelectedContext = (context: LabelContext | null) => {
    setState(prev => ({ ...prev, selectedContext: context }));
  };

  const setSelectedSize = (size: LabelSize | null) => {
    setState(prev => ({ ...prev, selectedSize: size }));
  };

  const setLabelName = (name: string) => {
    setState(prev => ({ ...prev, labelName: name }));
  };

  const setGeneratedZPL = (zpl: string | null) => {
    setState(prev => ({ ...prev, generatedZPL: zpl }));
  };

  const reset = () => {
    setState(initialState);
  };

  return (
    <WizardContext.Provider
      value={{
        ...state,
        setStep,
        nextStep,
        prevStep,
        setUploadedImage,
        setChunks,
        addChunk,
        updateChunk,
        removeChunk,
        setSelectedContext,
        setSelectedSize,
        setLabelName,
        setGeneratedZPL,
        reset,
      }}
    >
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useWizard must be used within WizardProvider');
  }
  return context;
}
