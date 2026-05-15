"use client";

import React, { useState } from "react";
import { ZnLayoutItem } from "../../types/layouts";
import { cn } from "../../utils/cn";
import { ZnRenderContent } from "./ZnRenderContent";
import { ZnButton } from "../ZnButton";
import { Check } from "lucide-react";

interface ZnWizardProps {
  steps: ZnLayoutItem[];
  onFinish?: (data: any) => void;
  className?: string;
  context?: any;
}

/**
 * ZnWizard - Motor de Pasos (Stepper) Enterprise.
 * Soporta contenido polimórfico y navegación secuencial.
 */
export const ZnWizard: React.FC<ZnWizardProps> = ({ 
  steps, 
  onFinish, 
  className,
  context 
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = steps[currentStepIndex];

  const isLastStep = currentStepIndex === steps.length - 1;

  const next = () => {
    if (!isLastStep) setCurrentStepIndex(currentStepIndex + 1);
    else if (onFinish) onFinish(context);
  };

  const back = () => {
    if (currentStepIndex > 0) setCurrentStepIndex(currentStepIndex - 1);
  };

  return (
    <div className={cn("w-full space-y-8", className)}>
      {/* Stepper Header */}
      <div className="flex items-center justify-between px-4 max-w-2xl mx-auto">
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStepIndex;
          const isActive = idx === currentStepIndex;
          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center gap-2 relative group">
                <div 
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10",
                    isCompleted ? "bg-primary border-primary text-primary-foreground" : 
                    isActive ? "border-primary text-primary shadow-lg scale-110" : 
                    "bg-background border-muted text-muted-foreground"
                  )}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={cn(
                  "text-xs font-medium absolute top-12 whitespace-nowrap transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className="flex-1 h-[2px] bg-muted mx-4 relative top-[-10px]">
                  <div 
                    className="absolute h-full bg-primary transition-all duration-500" 
                    style={{ width: isCompleted ? "100%" : "0%" }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="bg-background rounded-3xl border shadow-lg p-10 min-h-[300px]">
        {currentStep && (
          <div key={currentStep.id} className="animate-in slide-in-from-right-4 fade-in duration-300">
            <ZnRenderContent content={currentStep.content} context={context} />
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex justify-between mt-12 pt-6 border-t">
          <ZnButton 
            variant="outline" 
            onClick={back} 
            disabled={currentStepIndex === 0}
          >
            Atrás
          </ZnButton>
          <ZnButton 
            variant="primary" 
            onClick={next}
          >
            {isLastStep ? "Finalizar" : "Siguiente"}
          </ZnButton>
        </div>
      </div>
    </div>
  );
};
