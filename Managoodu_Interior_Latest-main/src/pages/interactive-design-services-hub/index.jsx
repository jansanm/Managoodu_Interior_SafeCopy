import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import ServiceHero from './components/ServiceHero';
import ServiceCard from './components/ServiceCard';
import ServiceConfigurator from './components/ServiceConfigurator';
import ProcessTimeline from './components/ProcessTimeline';
import InvestmentCalculator from './components/InvestmentCalculator';
import ClientSuccessStories from './components/ClientSuccessStories';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { Helmet } from 'react-helmet';

const InteractiveDesignServicesHub = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [showConfigurator, setShowConfigurator] = useState(false);

  const services = [
    {
      id: 'modern-home',
      title: 'Modern Home Makeover',
      category: 'Residential',
      description: 'Complete home transformation with contemporary design principles, smart space planning, and luxury finishes that reflect your personal style.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop',
      icon: 'Home',
      duration: '3-6 months',
      priceRange: '$50K - $200K',
      hasConfigurator: true,
      features: [
        'Complete space planning and layout optimization',
        'Custom furniture selection and placement',
        'Smart home technology integration',
        'Sustainable material sourcing',
        'Project management and coordination'
      ]
    },
    {
      id: 'kitchen-renovation',
      title: 'Kitchen Renovation Lab',
      category: 'Specialized',
      description: 'Interactive kitchen design with real-time 3D visualization, allowing you to experiment with layouts, materials, and appliances before construction.',
      image: '/assets/MHM.jpg',
      icon: 'ChefHat',
      duration: '6-12 weeks',
      priceRange: '$30K - $100K',
      hasConfigurator: true,
      features: [
        'Real-time 3D kitchen configurator',
        'Professional workflow optimization',
        'Premium appliance integration',
        'Custom cabinetry design',
        'Smart storage solutions'
      ]
    },
    {
      id: 'smart-lighting',
      title: 'Modern Bathroom Designs',
      category: 'Technology',
      description: 'Explore 8 modern bathroom layout options with innovative and stylish designs for every home.',
      image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=600&fit=crop',
      icon: 'Lightbulb',
      duration: '2-4 weeks',
      priceRange: '$5K - $25K',
      hasConfigurator: true,
      features: [
        'Circadian rhythm lighting systems',
        'Voice and app-controlled automation',
        'Energy-efficient LED solutions',
        'Mood scene programming',
        'Integration with existing smart home systems'
      ]
    },
    {
      id: 'luxury-office',
      title: 'Luxury Office Spaces',
      category: 'Commercial',
      description: 'Executive office design that enhances productivity while making powerful brand statements through sophisticated aesthetics.',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
      icon: 'Building',
      duration: '2-4 months',
      priceRange: '$40K - $150K',
      hasConfigurator: true,
      features: [
        'Executive workspace optimization',
        'Brand-aligned design elements',
        'Acoustic treatment and privacy solutions',
        'High-end furniture and fixtures',
        'Technology integration and cable management'
      ]
    },
    {
      id: 'modular-bedroom',
      title: 'Modular Bedroom Designer',
      category: 'Residential',
      description: 'Customizable bedroom layouts with modular furniture systems that adapt to changing needs and maximize space efficiency.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
      icon: 'Bed',
      duration: '4-8 weeks',
      priceRange: '$15K - $60K',
      hasConfigurator: true,
      features: [
        'Modular furniture arrangement tools',
        'Space optimization algorithms',
        'Custom storage integration',
        'Multi-functional furniture selection',
        'Flexible layout configurations'
      ]
    }
  ];

  const handleExploreService = (service) => {
    setSelectedService(service);
    if (service.hasConfigurator) {
      setShowConfigurator(true);
    }
  };

  const handleCloseConfigurator = () => {
    setShowConfigurator(false);
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <Helmet>
        <title>Design Services | MANAGOODU - Comprehensive Interior Design Solutions</title>
        <meta name="description" content="Discover our comprehensive interior design services. From concept to completion, we transform spaces with luxury, functionality, and timeless elegance." />
        <meta name="keywords" content="interior design services, luxury interiors, space planning, custom furniture, lighting design, color consultation" />
        <meta property="og:title" content="Design Services | MANAGOODU" />
        <meta property="og:description" content="Comprehensive interior design services for luxury spaces. Transform your vision into reality with our expert team." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://managoodu.com/interactive-design-services-hub" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Design Services | MANAGOODU" />
        <meta name="twitter:description" content="Luxury interior design services. From concept to completion, we create spaces that inspire." />
        <link rel="canonical" href="https://managoodu.com/interactive-design-services-hub" />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <ServiceHero />

        {/* Services Grid */}
        <section className="py-20 bg-amber-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
                <Icon name="Grid3X3" size={16} className="text-accent" />
                <span className="text-sm font-medium text-accent">Our Services</span>
              </div>
              
              <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
                Specialized Design
                <span className="block text-accent">Services</span>
              </h2>
              
              <p className="text-xl text-muted max-w-3xl mx-auto">
                Each service is crafted to address specific design challenges with innovative solutions and interactive tools that bring your vision to life.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onExplore={handleExploreService}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <ProcessTimeline />

        {/* Investment Calculator */}
        <InvestmentCalculator />

        {/* Client Success Stories */}
        <ClientSuccessStories />

        {/* Final CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-playfair text-4xl lg:text-5xl font-bold mb-6">
                Transform Your Space with
                <span className="block text-accent">HitsPerfect Interiors</span>
              </h2>
              
              <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
                Experience the difference of working with design experts who combine creativity with cutting-edge technology. Your dream space is just a consultation away.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
                >
                  Schedule Free Consultation
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Phone"
                  iconPosition="left"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Call (555) 123-4567
                </Button>
              </div>

              {/* Contact Info */}
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                    <Icon name="MapPin" size={24} className="text-accent" />
                  </div>
                  <h3 className="font-medium text-primary-foreground mb-1">Visit Our Showroom</h3>
                  <p className="text-primary-foreground/70 text-sm">
                    123 Design District<br />
                    Los Angeles, CA 90210
                  </p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                    <Icon name="Clock" size={24} className="text-accent" />
                  </div>
                  <h3 className="font-medium text-primary-foreground mb-1">Business Hours</h3>
                  <p className="text-primary-foreground/70 text-sm">
                    Mon-Fri: 9AM-6PM<br />
                    Sat: 10AM-4PM
                  </p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                    <Icon name="Award" size={24} className="text-accent" />
                  </div>
                  <h3 className="font-medium text-primary-foreground mb-1">Award Winning</h3>
                  <p className="text-primary-foreground/70 text-sm">
                    15+ Years Experience<br />
                    500+ Happy Clients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-cta rounded-lg flex items-center justify-center">
                <Icon name="Home" size={16} color="var(--color-accent-foreground)" strokeWidth={2.5} />
              </div>
              <span className="font-playfair text-xl font-semibold text-primary">
                HitsPerfect Interiors
              </span>
            </div>
            <p className="text-muted text-sm mb-6">
              Transforming spaces, enhancing lives through exceptional design.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-muted">
              <span>© {new Date().getFullYear()} HitsPerfect Interiors</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Service Configurator Modal */}
      {showConfigurator && selectedService && (
        <ServiceConfigurator
          service={selectedService}
          onClose={handleCloseConfigurator}
        />
      )}
    </div>
  );
};

export default InteractiveDesignServicesHub;