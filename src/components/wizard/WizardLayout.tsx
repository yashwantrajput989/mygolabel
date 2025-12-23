import { useWizard } from '@/context/WizardContext';
import { StepIndicator } from './StepIndicator';
import { Step1Upload } from './Step1Upload';
import { Step2Identify } from './Step2Identify';
import { Step3Configure } from './Step3Configure';
import { Step4Context } from './Step4Context';
import { Step5MapFields } from './Step5MapFields';
import { Step6Generate } from './Step6Generate';
import { Step7Save } from './Step7Save';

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border glass-strong sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-primary-sm">
                <span className="text-primary-foreground font-bold text-lg">M</span>
              </div>
              <div>
                <h1 className="font-bold text-lg">Mygo Label Wizard</h1>
                <p className="text-xs text-muted-foreground">Design once. Print anywhere.</p>
              </div>
            </div>
          </div>
          <StepIndicator />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {renderStep()}
      </main>
    </div>
  );
}
