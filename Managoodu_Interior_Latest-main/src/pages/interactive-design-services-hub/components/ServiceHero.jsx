import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceHero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-accent rounded-full"></div>
        <div className="absolute bottom-40 right-32 w-24 h-24 border border-accent rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-accent rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Layers" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Premium Design Services</span>
          </div>
          
          <h1 className="font-playfair text-5xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
            Interactive Design
            <span className="block text-accent">Services Hub</span>
          </h1>
          
          <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed mb-8">
            Explore our comprehensive suite of specialized interior design services. From modern home makeovers to smart lighting solutions, each service features interactive tools to help you visualize your dream space.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            variant="default"
            size="lg"
            iconName="Play"
            iconPosition="left"
            className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
          >
            Explore Services
          </Button>
          <Button
            variant="outline"
            size="lg"
            iconName="Calendar"
            iconPosition="left"
            className="border-accent/20 text-accent hover:bg-accent/10"
          >
            Book Consultation
          </Button>
        </div>

        {/* Service Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">500+</div>
            <div className="text-sm text-muted">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">5</div>
            <div className="text-sm text-muted">Specialized Services</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">98%</div>
            <div className="text-sm text-muted">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">15+</div>
            <div className="text-sm text-muted">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;