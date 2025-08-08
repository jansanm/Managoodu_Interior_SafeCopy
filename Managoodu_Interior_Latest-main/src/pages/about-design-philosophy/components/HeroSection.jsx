import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-secondary to-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-accent rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-cta rounded-full"></div>
        <div className="absolute bottom-40 left-1/4 w-16 h-16 border border-success rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-1 bg-accent rounded-full"></div>
                <span className="font-inter text-sm font-medium text-accent uppercase tracking-wider">
                  Our Story
                </span>
              </div>
              <h1 className="font-playfair text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Where Vision
                <span className="block text-accent">Meets Reality</span>
              </h1>
            </div>

            <p className="font-inter text-lg text-muted leading-relaxed max-w-xl">
              At HitsPerfect Interiors, we believe that living spaces are emotional canvases that reflect personal identity and aspirations. Our journey began with a simple yet profound understanding: exceptional design isn't about following trends—it's about creating timeless environments that evolve with your life.
            </p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Icon name="Award" size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-inter font-semibold text-primary">15+ Years</div>
                  <div className="font-inter text-sm text-muted">Experience</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="Users" size={20} className="text-success" />
                </div>
                <div>
                  <div className="font-inter font-semibold text-primary">500+</div>
                  <div className="font-inter text-sm text-muted">Happy Clients</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-cta/10 rounded-lg flex items-center justify-center">
                  <Icon name="Star" size={20} className="text-cta" />
                </div>
                <div>
                  <div className="font-inter font-semibold text-primary">25+</div>
                  <div className="font-inter text-sm text-muted">Awards</div>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/assets/Where Vision.jpg"
                alt="HitsPerfect Interiors design showcase"
                className="w-full h-[600px] object-cover"
                onError={(e) => {
                  console.error('Image failed to load:', e.target.src);
                }}
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-surface p-6 rounded-xl shadow-elevation border border-border/20 max-w-xs">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="Quote" size={16} className="text-accent-foreground" />
                </div>
                <div>
                  <div className="font-inter font-semibold text-primary text-sm">Our Philosophy</div>
                </div>
              </div>
              <p className="font-inter text-sm text-muted leading-relaxed">
                "Design that evolves with you, creating spaces that tell your unique story."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;