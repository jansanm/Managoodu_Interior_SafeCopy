import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessTimeline = () => {
  const processSteps = [
    {
      id: 1,
      title: "Discovery & Consultation",
      description: "In-depth discussion about your vision, lifestyle, and requirements. We explore your preferences, budget, and timeline to create a comprehensive project brief.",
      duration: "1-2 weeks",
      icon: "MessageCircle",
      deliverables: ["Project brief", "Style preferences", "Budget planning", "Timeline roadmap"]
    },
    {
      id: 2,
      title: "Concept Development",
      description: "Our design team creates initial concepts, mood boards, and 3D visualizations. We present multiple design directions for your consideration.",
      duration: "2-3 weeks",
      icon: "Lightbulb",
      deliverables: ["Mood boards", "3D renderings", "Material samples", "Concept presentations"]
    },
    {
      id: 3,
      title: "Design Refinement",
      description: "Based on your feedback, we refine the chosen concept, finalize materials, and create detailed technical drawings and specifications.",
      duration: "2-4 weeks",
      icon: "Edit",
      deliverables: ["Final designs", "Technical drawings", "Material specifications", "Furniture selections"]
    },
    {
      id: 4,
      title: "Project Management",
      description: "We coordinate with contractors, suppliers, and artisans to ensure seamless execution. Regular updates keep you informed throughout the process.",
      duration: "4-12 weeks",
      icon: "Settings",
      deliverables: ["Project timeline", "Contractor coordination", "Quality control", "Progress updates"]
    },
    {
      id: 5,
      title: "Installation & Styling",
      description: "Final installation of all elements, furniture placement, and styling touches. We ensure every detail meets our exacting standards.",
      duration: "1-2 weeks",
      icon: "Home",
      deliverables: ["Complete installation", "Final styling", "Quality inspection", "Project handover"]
    }
  ];

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Clock" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Design Process</span>
          </div>
          
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Transparent Design
            <span className="block text-accent">Methodology</span>
          </h2>
          
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Our proven 5-step process ensures exceptional results while maintaining complete transparency throughout your design journey.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent/20 hidden lg:block"></div>

          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <div key={step.id} className="relative flex flex-col lg:flex-row items-start lg:items-center">
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-accent rounded-full border-4 border-background hidden lg:block"></div>
                
                {/* Step Number - Mobile */}
                <div className="lg:hidden mb-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-accent-foreground font-bold">{step.id}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:ml-16 bg-card rounded-2xl p-8 shadow-elevation hover:shadow-2xl transition-all duration-300 w-full">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                          <Icon name={step.icon} size={24} className="text-accent" />
                        </div>
                        <div>
                          <h3 className="font-playfair text-xl font-semibold text-primary">
                            {step.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-muted">
                            <Icon name="Clock" size={14} />
                            <span>{step.duration}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted leading-relaxed mb-6">
                        {step.description}
                      </p>

                      {/* Deliverables */}
                      <div>
                        <h4 className="font-medium text-foreground mb-3">Key Deliverables:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {step.deliverables.map((deliverable, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <Icon name="Check" size={14} className="text-success" />
                              <span className="text-sm text-foreground">{deliverable}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Step Number - Desktop */}
                    <div className="hidden lg:block ml-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-accent to-cta rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-accent-foreground">{step.id}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-accent to-cta rounded-2xl p-8 text-accent-foreground">
            <h3 className="font-playfair text-2xl font-bold mb-4">
              Ready to Start Your Design Journey?
            </h3>
            <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
              Our transparent process ensures you're informed and involved at every step. Let's create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-white/90 text-primary px-6 py-3 rounded-lg font-medium hover:bg-white transition-colors duration-200 flex items-center space-x-2">
                <Icon name="Calendar" size={18} />
                <span>Schedule Consultation</span>
              </button>
              <button className="border border-white/30 text-accent-foreground px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors duration-200 flex items-center space-x-2">
                <Icon name="Download" size={18} />
                <span>Download Process Guide</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;