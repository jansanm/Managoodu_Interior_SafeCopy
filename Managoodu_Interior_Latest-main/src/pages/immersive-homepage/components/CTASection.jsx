import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const features = [
    {
      icon: 'Compass',
      title: 'Style Discovery',
      description: 'Take our AI-powered quiz to discover your unique design aesthetic',
      action: 'Start Quiz',
      link: '/style-discovery-experience',
      color: '#d4af37'
    },
    {
      icon: 'Eye',
      title: 'Project Gallery',
      description: 'Explore our portfolio of stunning transformations and get inspired',
      action: 'View Gallery',
      link: '/project-transformations-gallery',
      color: '#87a96b'
    },
    {
      icon: 'Calendar',
      title: 'Free Consultation',
      description: 'Book a complimentary consultation with our design experts',
      action: 'Book Now',
      link: '/consultation-booking-system',
      color: '#c9a961'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients', icon: 'Users' },
    { number: '1000+', label: 'Projects Completed', icon: 'Home' },
    { number: '15+', label: 'Years Experience', icon: 'Award' },
    { number: '98%', label: 'Client Satisfaction', icon: 'Star' }
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden" style={{
      backgroundImage: 'url(/assets/images/j2.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cta/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Main CTA Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Ready to Transform
            <br />
            <span className="text-accent">Your Space?</span>
          </h2>
          <p className="font-inter text-xl lg:text-2xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of satisfied clients who have elevated their living experience with HitsPerfect Interiors. 
            Your dream space is just one consultation away.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-surface/10 backdrop-blur-sm rounded-2xl p-8 h-full border border-primary-foreground/10 hover:border-accent/30 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex flex-col items-center text-center space-y-6">
                  {/* Icon */}
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <Icon 
                      name={feature.icon} 
                      size={32} 
                      color={feature.color}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="font-playfair text-2xl font-bold text-primary-foreground">
                      {feature.title}
                    </h3>
                    <p className="font-inter text-primary-foreground/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant="outline"
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="border-accent/30 text-accent hover:bg-accent/10 group-hover:border-accent/50"
                    onClick={() => window.location.href = feature.link}
                  >
                    {feature.action}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <Icon name={stat.icon} size={24} color="var(--color-accent)" />
                </div>
                <div>
                  <div className="font-playfair text-3xl lg:text-4xl font-bold text-primary-foreground mb-1">
                    {stat.number}
                  </div>
                  <div className="font-inter text-primary-foreground/70 text-sm lg:text-base">
                    {stat.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-surface/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-primary-foreground/10 max-w-4xl mx-auto">
            <h3 className="font-playfair text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
              Let's Create Something Beautiful Together
            </h3>
            <p className="font-inter text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Schedule your complimentary consultation today and take the first step toward your dream space. 
              Our expert designers are ready to bring your vision to life.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation px-8 py-4"
                onClick={() => window.location.href = '/consultation-booking-system'}
              >
                Book Free Consultation
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent/10 px-8 py-4"
                onClick={() => window.open('tel:+1-555-PERFECT', '_self')}
              >
                Call (555) PERFECT
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mt-8 pt-8 border-t border-primary-foreground/10">
              <div className="flex items-center space-x-2 text-primary-foreground/70">
                <Icon name="Shield" size={16} color="var(--color-success)" />
                <span className="font-inter text-sm">Fully Insured & Licensed</span>
              </div>
              <div className="flex items-center space-x-2 text-primary-foreground/70">
                <Icon name="Clock" size={16} color="var(--color-success)" />
                <span className="font-inter text-sm">Free 30-Min Consultation</span>
              </div>
              <div className="flex items-center space-x-2 text-primary-foreground/70">
                <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                <span className="font-inter text-sm">100% Satisfaction Guarantee</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;