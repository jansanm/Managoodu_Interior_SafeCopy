import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DesignMethodology = () => {
  const [activeStep, setActiveStep] = useState(0);

  const methodologySteps = [
    {
      id: 0,
      title: "Discovery & Vision",
      duration: "Week 1-2",
      icon: "Search",
      description: "We begin with deep listening—understanding your lifestyle, aspirations, and the story you want your space to tell.",
      details: [
        "Comprehensive lifestyle assessment and needs analysis",
        "Space functionality evaluation and flow optimization",
        "Personal style discovery through visual preference mapping",
        "Budget planning and timeline establishment",
        "Initial concept development and mood board creation"
      ],
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop"
    },
    {
      id: 1,
      title: "Concept Development",
      duration: "Week 3-4",
      icon: "Lightbulb",
      description: "Translating your vision into tangible design concepts with detailed plans, 3D visualizations, and material selections.",
      details: [
        "Detailed floor plans and space planning solutions",
        "3D renderings and virtual walkthroughs",
        "Color palette development and material selection",
        "Furniture and fixture specifications",
        "Lighting design and ambiance planning"
      ],
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=500&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Refinement & Approval",
      duration: "Week 5-6",
      icon: "RefreshCw",
      description: "Collaborative refinement process ensuring every detail aligns with your vision before implementation begins.",
      details: [
        "Design presentation and client feedback integration",
        "Material samples and finish selections",
        "Detailed project timeline and milestone planning",
        "Contractor selection and coordination",
        "Final design approval and documentation"
      ],
      image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=500&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Implementation",
      duration: "Week 7-12",
      icon: "Hammer",
      description: "Meticulous execution with regular updates, quality control, and seamless coordination of all project elements.",
      details: [
        "Project management and timeline coordination",
        "Quality control and progress monitoring",
        "Regular client updates and milestone reviews",
        "Vendor coordination and delivery management",
        "Installation supervision and styling"
      ],
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=500&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Reveal & Beyond",
      duration: "Week 13+",
      icon: "Star",
      description: "The magical reveal moment followed by ongoing support to ensure your space continues to evolve with your needs.",
      details: [
        "Final styling and space preparation",
        "Client walkthrough and space orientation",
        "Care instructions and maintenance guidance",
        "3-month follow-up and adjustment period",
        "Ongoing relationship for future updates"
      ],
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=500&h=400&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-1 bg-success rounded-full"></div>
            <span className="font-inter text-sm font-medium text-success uppercase tracking-wider">
              Our Process
            </span>
            <div className="w-12 h-1 bg-success rounded-full"></div>
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary">
            Design Methodology
          </h2>
          <p className="font-inter text-lg text-muted max-w-3xl mx-auto leading-relaxed">
            Our proven 5-step process ensures every project is a collaborative journey from initial vision to final reveal, with transparency and excellence at every stage.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Steps Navigation */}
          <div className="space-y-4">
            {methodologySteps.map((step, index) => (
              <div
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  activeStep === index
                    ? 'border-accent bg-accent/5 shadow-elevation'
                    : 'border-border/20 bg-surface hover:border-accent/30 hover:shadow-md'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                    activeStep === index
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-muted/10 text-muted'
                  }`}>
                    <Icon name={step.icon} size={20} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`font-playfair text-xl font-semibold transition-colors duration-300 ${
                        activeStep === index ? 'text-accent' : 'text-primary'
                      }`}>
                        {step.title}
                      </h3>
                      <span className="font-inter text-xs font-medium text-muted bg-muted/10 px-2 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                    <p className="font-inter text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Step Details */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-surface rounded-2xl shadow-elevation border border-border/20 overflow-hidden">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={methodologySteps[activeStep].image}
                  alt={`${methodologySteps[activeStep].title} process visualization`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                      <Icon name={methodologySteps[activeStep].icon} size={18} className="text-accent-foreground" />
                    </div>
                    <div>
                      <h4 className="font-playfair text-lg font-semibold text-white">
                        {methodologySteps[activeStep].title}
                      </h4>
                      <span className="font-inter text-sm text-white/80">
                        {methodologySteps[activeStep].duration}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="font-inter text-base text-foreground leading-relaxed mb-6">
                  {methodologySteps[activeStep].description}
                </p>

                <div className="space-y-3">
                  <h5 className="font-inter text-sm font-semibold text-primary uppercase tracking-wider">
                    Key Activities
                  </h5>
                  <ul className="space-y-3">
                    {methodologySteps[activeStep].details.map((detail, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                          <Icon name="Check" size={12} className="text-success" />
                        </div>
                        <span className="font-inter text-sm text-muted leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignMethodology;