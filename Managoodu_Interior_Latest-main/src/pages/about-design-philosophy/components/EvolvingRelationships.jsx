import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EvolvingRelationships = () => {
  const services = [
    {
      id: 1,
      title: "Post-Project Support",
      duration: "First 6 Months",
      icon: "Shield",
      description: "Comprehensive support to ensure your space continues to function perfectly as you settle in.",
      features: [
        "Monthly check-ins and adjustments",
        "Warranty coverage on all installations",
        "Styling refinements and tweaks",
        "Maintenance guidance and care instructions",
        "Priority response for any concerns"
      ],
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Seasonal Refresh Services",
      duration: "Quarterly Options",
      icon: "RefreshCw",
      description: "Keep your space feeling fresh and current with seasonal updates that reflect changing trends and your evolving taste.",
      features: [
        "Seasonal color palette updates",
        "Textile and accessory refreshes",
        "Artwork rotation and curation",
        "Lighting adjustments for seasons",
        "Holiday and special occasion styling"
      ],
      image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Lifestyle Evolution Support",
      duration: "Ongoing Partnership",
      icon: "TrendingUp",
      description: "As your life changes, your space should evolve too. We're here for major life transitions and growing needs.",
      features: [
        "Space reconfiguration for life changes",
        "New room additions and expansions",
        "Furniture updates and replacements",
        "Technology integration upgrades",
        "Multi-generational living adaptations"
      ],
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop"
    }
  ];

  const clientJourney = [
    {
      phase: "Initial Consultation",
      description: "Understanding your vision and lifestyle needs",
      icon: "MessageCircle",
      color: "accent"
    },
    {
      phase: "Design Development",
      description: "Creating your personalized design solution",
      icon: "Lightbulb",
      color: "cta"
    },
    {
      phase: "Project Implementation",
      description: "Bringing your vision to life with precision",
      icon: "Hammer",
      color: "success"
    },
    {
      phase: "Living & Evolving",
      description: "Ongoing support as your space grows with you",
      icon: "Heart",
      color: "warning"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-1 bg-accent rounded-full"></div>
            <span className="font-inter text-sm font-medium text-accent uppercase tracking-wider">
              Long-term Partnership
            </span>
            <div className="w-12 h-1 bg-accent rounded-full"></div>
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary">
            Design That
            <span className="block text-accent">Evolves With You</span>
          </h2>
          <p className="font-inter text-lg text-muted max-w-3xl mx-auto leading-relaxed">
            Our relationship doesn't end at project completion. We believe in creating lasting partnerships that support your evolving lifestyle, ensuring your space continues to serve and inspire you for years to come.
          </p>
        </div>

        {/* Client Journey */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-3xl font-bold text-primary mb-4">Your Journey With Us</h3>
            <p className="font-inter text-muted max-w-2xl mx-auto">
              From initial vision to ongoing evolution, we're with you every step of the way
            </p>
          </div>

          <div className="relative">
            {/* Journey Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-cta via-success to-warning transform -translate-y-1/2"></div>

            <div className="grid lg:grid-cols-4 gap-8">
              {clientJourney.map((step, index) => (
                <div key={index} className="relative text-center">
                  {/* Icon */}
                  <div className={`relative z-10 w-16 h-16 mx-auto mb-4 bg-${step.color}/10 rounded-full flex items-center justify-center shadow-elevation`}>
                    <Icon name={step.icon} size={24} className={`text-${step.color}`} />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h4 className="font-playfair text-lg font-semibold text-primary">
                      {step.phase}
                    </h4>
                    <p className="font-inter text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-surface border-2 border-border/20 rounded-full flex items-center justify-center">
                    <span className="font-inter text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-surface rounded-2xl shadow-elevation border border-border/20 overflow-hidden hover:shadow-lg transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.title} service visualization`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-accent/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Icon name={service.icon} size={20} className="text-accent-foreground" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="font-inter text-sm font-medium text-white bg-accent/90 px-3 py-1 rounded-full backdrop-blur-sm">
                    {service.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="font-inter text-sm text-muted leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="font-inter text-sm font-semibold text-primary">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-4 h-4 bg-success/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                            <Icon name="Check" size={10} className="text-success" />
                          </div>
                          <span className="font-inter text-xs text-muted leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-accent/10 via-cta/10 to-success/10 rounded-2xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="space-y-4">
              <h3 className="font-playfair text-3xl lg:text-4xl font-bold text-primary">
                Ready to Begin Your Design Journey?
              </h3>
              <p className="font-inter text-lg text-muted leading-relaxed">
                Let's create a space that not only reflects who you are today but grows with who you're becoming. Our partnership approach ensures your investment continues to deliver value for years to come.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
                onClick={() => window.location.href = '/consultation-booking-system'}
              >
                Schedule Consultation
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="MessageCircle"
                iconPosition="left"
                className="border-accent/20 text-accent hover:bg-accent/10"
              >
                Start Conversation
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 pt-8 border-t border-border/20">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span className="font-inter text-sm text-muted">Lifetime Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Award" size={16} className="text-warning" />
                <span className="font-inter text-sm text-muted">Award-Winning Team</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Heart" size={16} className="text-error" />
                <span className="font-inter text-sm text-muted">98% Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvolvingRelationships;