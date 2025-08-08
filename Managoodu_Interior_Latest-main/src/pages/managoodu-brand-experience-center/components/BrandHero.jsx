import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BrandHero = ({ scrollY }) => {
  const [isLogoAnimated, setIsLogoAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLogoAnimated(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-background via-accent/5 to-background"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Logo Animation */}
        <div className={`transition-all duration-2000 ${isLogoAnimated ? 'scale-100 opacity-100' : 'scale-150 opacity-0'}`}>
          <div className="flex items-center justify-center mb-4">
            <div className="relative group">
              <img 
                src="/assets/images/qaaaa.png" 
                alt="MANAGOODU Logo" 
                className="w-40 h-40 lg:w-64 lg:h-64 object-contain transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          </div>
        </div>

        {/* Brand Name and Tagline */}
        <div className={`transition-all duration-1500 delay-500 ${isLogoAnimated ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h1 className="font-playfair text-6xl lg:text-8xl font-bold text-primary mb-4 tracking-tight">
            MANAGOODU
          </h1>
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-16 h-px bg-accent"></div>
            <p className="font-inter text-xl lg:text-2xl text-accent font-medium tracking-wider">
              YOUR VISION, OUR CRAFT
            </p>
            <div className="w-16 h-px bg-accent"></div>
          </div>
        </div>

        {/* Brand Promise */}
        <div className={`transition-all duration-1500 delay-1000 ${isLogoAnimated ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="font-inter text-xl lg:text-2xl text-muted max-w-3xl mx-auto mb-12 leading-relaxed">
            We transform spaces into living expressions of your unique story, 
            where every detail reflects your vision and our commitment to excellence.
          </p>
        </div>

        {/* Brand Values */}
        <div className={`transition-all duration-1500 delay-1500 ${isLogoAnimated ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="Eye" size={24} className="text-accent" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary">Vision</h3>
              <p className="font-inter text-sm text-muted text-center">Understanding your unique lifestyle and aspirations</p>
            </div>
            
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="Hammer" size={24} className="text-accent" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary">Craft</h3>
              <p className="font-inter text-sm text-muted text-center">Meticulous attention to every detail and finish</p>
            </div>
            
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="Heart" size={24} className="text-accent" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary">Excellence</h3>
              <p className="font-inter text-sm text-muted text-center">Surpassing expectations in every project</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className={`transition-all duration-1500 delay-2000 ${isLogoAnimated ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              iconName="ArrowRight"
              iconPosition="right"
              className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation px-8"
            >
              Explore Our Story
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              iconName="Play"
              iconPosition="left"
              className="border-accent text-accent hover:bg-accent/10 px-8"
            >
              Watch Brand Film
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <Icon name="ChevronDown" size={24} className="text-accent" />
          <span className="font-inter text-sm text-muted">Discover Our Craft</span>
        </div>
      </div>
    </section>
  );
};

export default BrandHero;