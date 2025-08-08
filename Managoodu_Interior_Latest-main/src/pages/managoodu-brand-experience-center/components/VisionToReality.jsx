import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const VisionToReality = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      phase: "Discovery",
      title: "Understanding Your Vision",
      description: "Deep dive into your lifestyle, preferences, and aspirations",
      icon: "Search",
      duration: "Week 1-2",
      activities: [
        "Lifestyle assessment and space analysis",
        "Vision board development",
        "Cultural and personal preference mapping",
        "Budget and timeline planning"
      ]
    },
    {
      phase: "Conceptualization", 
      title: "Crafting the Design Story",
      description: "Translating your vision into comprehensive design concepts",
      icon: "Lightbulb",
      duration: "Week 3-5",
      activities: [
        "Concept development and mood boards",
        "3D visualization and virtual walkthroughs",
        "Material and color palette selection",
        "Custom furniture and fixture design"
      ]
    },
    {
      phase: "Refinement",
      title: "Perfecting Every Detail",
      description: "Meticulous refinement ensuring every element serves your vision",
      icon: "Settings",
      duration: "Week 6-8",
      activities: [
        "Design iteration and client feedback",
        "Technical drawings and specifications",
        "Vendor coordination and material sourcing",
        "Timeline optimization and planning"
      ]
    },
    {
      phase: "Realization",
      title: "Bringing Vision to Life",
      description: "Expert execution with continuous quality assurance",
      icon: "Hammer",
      duration: "Week 9-16",
      activities: [
        "Project management and coordination",
        "Quality control at every milestone",
        "Real-time updates and communication",
        "Final styling and space activation"
      ]
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Vision to Reality
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            Our meticulous process transforms your vision into crafted reality, 
            ensuring every detail reflects your unique story and lifestyle.
          </p>
        </div>

        {/* Timeline Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4 bg-background rounded-full p-2 shadow-elevation">
            {processSteps.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-accent text-accent-foreground shadow-elevation'
                    : 'text-muted hover:text-accent hover:bg-accent/5'
                }`}
              >
                <Icon name={step.icon} size={18} />
                <span className="font-inter font-medium text-sm">{step.phase}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Step Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Step Details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Icon name={processSteps[activeStep].icon} size={28} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-primary">
                    {processSteps[activeStep].title}
                  </h3>
                  <p className="font-inter text-accent font-medium">
                    {processSteps[activeStep].duration}
                  </p>
                </div>
              </div>
              
              <p className="font-inter text-lg text-muted leading-relaxed">
                {processSteps[activeStep].description}
              </p>
            </div>

            {/* Activities List */}
            <div className="space-y-4">
              <h4 className="font-playfair text-xl font-semibold text-primary">
                Key Activities
              </h4>
              <div className="space-y-3">
                {processSteps[activeStep].activities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Check" size={14} className="text-accent" />
                    </div>
                    <span className="font-inter text-foreground leading-relaxed">
                      {activity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Visual Timeline */}
          <div className="relative">
            {/* Timeline Visual */}
            <div className="relative bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl p-8 h-96">
              {/* Progress Bar */}
              <div className="absolute top-8 left-8 right-8 h-2 bg-accent/20 rounded-full">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-1000"
                  style={{ width: `${((activeStep + 1) / processSteps.length) * 100}%` }}
                ></div>
              </div>

              {/* Step Indicators */}
              <div className="absolute top-7 left-8 right-8 flex justify-between">
                {processSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      index <= activeStep ? 'bg-accent' : 'bg-accent/20'
                    }`}
                  ></div>
                ))}
              </div>

              {/* Central Visualization */}
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center shadow-elevation mb-4">
                    <Icon name={processSteps[activeStep].icon} size={36} className="text-accent" />
                  </div>
                  <h4 className="font-playfair text-xl font-bold text-primary mb-2">
                    {processSteps[activeStep].phase}
                  </h4>
                  <p className="font-inter text-accent font-medium">
                    {processSteps[activeStep].duration}
                  </p>
                </div>
              </div>

              {/* Floating Elements */}
              {[...Array(3)].map((_, index) => (
                <div
                  key={index}
                  className={`absolute w-3 h-3 bg-accent/30 rounded-full animate-pulse`}
                  style={{
                    top: `${20 + index * 25}%`,
                    left: `${10 + index * 30}%`,
                    animationDelay: `${index * 0.5}s`
                  }}
                ></div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-surface rounded-lg border border-border/10 hover:bg-accent/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="ChevronLeft" size={16} className="text-accent" />
                <span className="font-inter text-sm text-accent">Previous</span>
              </button>
              
              <button
                onClick={() => setActiveStep(Math.min(processSteps.length - 1, activeStep + 1))}
                disabled={activeStep === processSteps.length - 1}
                className="flex items-center space-x-2 px-4 py-2 bg-surface rounded-lg border border-border/10 hover:bg-accent/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="font-inter text-sm text-accent">Next</span>
                <Icon name="ChevronRight" size={16} className="text-accent" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionToReality;