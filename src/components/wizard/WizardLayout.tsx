import { useWizard } from '@/context/WizardContext';
import { StepIndicator } from './StepIndicator';
import { Step1Upload } from './Step1Upload';
import { Step2Identify } from './Step2Identify';
import { Step3Configure } from './Step3Configure';
import { Step4Context } from './Step4Context';
import { Step5MapFields } from './Step5MapFields';
import { Step6Generate } from './Step6Generate';
import { Step7Save } from './Step7Save';
import { Home, HelpCircle, User } from 'lucide-react';

export function WizardLayout() {
  const { currentStep } = useWizard();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Upload />;
      case 2:
        return <Step2Identify />;
      case 3:
        return <Step3Configure />;
      case 4:
        return <Step4Context />;
      case 5:
        return <Step5MapFields />;
      case 6:
        return <Step6Generate />;
      case 7:
        return <Step7Save />;
      default:
        return <Step1Upload />;
    }
  };

  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Fiori Shell Header */}
      <header className="fiori-shell flex items-center justify-between px-4 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-white/10 flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-semibold text-white/90 text-sm">Mygo Label Wizard</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 rounded hover:bg-white/10 transition-colors">
            <Home className="w-4 h-4 text-white/80" />
          </button>
          <button className="p-2 rounded hover:bg-white/10 transition-colors">
            <HelpCircle className="w-4 h-4 text-white/80" />
          </button>
          <button className="p-2 rounded hover:bg-white/10 transition-colors">
            <User className="w-4 h-4 text-white/80" />
          </button>
        </div>
      </header>

      {/* Fiori Page Header with Wizard Steps */}
      <div className="fiori-page-header">
        <div className="container">
          <div className="mb-4">
            <h1 className="text-xl font-semibold text-foreground">Create Label Template</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Design once. Print anywhere. No ZPL headaches.
            </p>
          </div>
          <StepIndicator />
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 container py-6">
        <div className="animate-fade-in">
          {renderStep()}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-3 px-4">
        <div className="container flex items-center justify-between text-xs text-muted-foreground">
          <span>Mygo Label Wizard v2.0 — SAP Fiori Edition</span>
          <span>© 2024 Mygo</span>
        </div>
      </footer>
    </div>
  );
}
