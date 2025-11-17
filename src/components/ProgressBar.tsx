import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex items-center justify-between mb-2">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              index < currentStep 
                ? 'bg-diwali-gold text-diwali-maroon' 
                : index === currentStep 
                  ? 'bg-diwali-gold animate-pulse-glow text-diwali-maroon' 
                  : 'bg-gray-300 text-gray-600'
            }`}>
              {index + 1}
            </div>
            <span className={`text-xs mt-2 text-center ${
              index <= currentStep ? 'text-diwali-gold' : 'text-gray-400'
            }`}>
              {step}
            </span>
          </div>
        ))}
      </div>
      <div className="relative">
        <div className="h-2 bg-gray-300 rounded-full">
          <div 
            className="h-2 bg-gradient-to-r from-diwali-gold to-festival-amber rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;