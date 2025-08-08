import React from 'react';

const QuizProgress = ({ currentStep, totalSteps, progress }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-muted">
          Question {currentStep} of {totalSteps}
        </span>
        <span className="text-sm font-medium text-accent">
          {Math.round(progress)}% Complete
        </span>
      </div>
      
      <div className="w-full bg-border rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent to-cta transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="flex justify-between mt-2">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              index < currentStep 
                ? 'bg-accent' 
                : index === currentStep - 1 
                ? 'bg-cta' :'bg-border'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default QuizProgress;