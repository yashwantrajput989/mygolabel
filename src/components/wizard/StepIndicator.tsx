import { useWizard } from '@/context/WizardContext';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { number: 1, title: 'Upload' },
  { number: 2, title: 'Identify' },
  { number: 3, title: 'Configure' },
  { number: 4, title: 'Context' },
  { number: 5, title: 'Map Fields' },
  { number: 6, title: 'Generate' },
  { number: 7, title: 'Save' },
];

export function StepIndicator() {
  const { currentStep, setStep } = useWizard();

  return (
    <div className="flex items-center justify-center gap-2">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.number;
        const isCurrent = currentStep === step.number;
        const isClickable = step.number <= currentStep;

        return (
          <div key={step.number} className="flex items-center">
            <button
              onClick={() => isClickable && setStep(step.number as 1 | 2 | 3 | 4 | 5 | 6 | 7)}
              disabled={!isClickable}
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300',
                isClickable && 'cursor-pointer hover:bg-secondary/50',
                !isClickable && 'cursor-not-allowed opacity-50'
              )}
            >
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono font-semibold transition-all duration-300',
                  isCompleted && 'bg-primary text-primary-foreground glow-primary-sm',
                  isCurrent && 'bg-primary text-primary-foreground glow-primary animate-pulse-glow',
                  !isCompleted && !isCurrent && 'bg-secondary text-muted-foreground'
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.number}
              </div>
              <span
                className={cn(
                  'hidden md:block text-sm font-medium transition-colors duration-300',
                  isCurrent && 'text-foreground',
                  isCompleted && 'text-primary',
                  !isCompleted && !isCurrent && 'text-muted-foreground'
                )}
              >
                {step.title}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-8 h-0.5 mx-1 transition-colors duration-300',
                  currentStep > step.number ? 'bg-primary' : 'bg-border'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
