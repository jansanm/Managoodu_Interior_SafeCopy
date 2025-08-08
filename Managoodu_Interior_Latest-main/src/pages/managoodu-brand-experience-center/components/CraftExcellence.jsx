import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CraftExcellence = () => {
  const [activeElement, setActiveElement] = useState(0);

  const craftElements = [
    {
      title: "Signature Materials",
      description: "Curated selection of premium materials from artisanal partners worldwide",
      icon: "Package",
      details: "Hand-selected marble from Italian quarries, sustainably sourced hardwoods, and custom-woven textiles"
    },
    {
      title: "Artisanal Partnerships", 
      description: "Collaborations with master craftsmen who share our commitment to excellence",
      icon: "Users",
      details: "Relationships built over decades with furniture makers, textile artists, and metalwork specialists"
    },
    {
      title: "Custom Fabrication",
      description: "Bespoke furniture and fixtures designed specifically for your space",
      icon: "Hammer",
      details: "In-house workshops creating one-of-a-kind pieces that reflect your personal style"
    },
    {
      title: "Quality Assurance",
      description: "Rigorous standards ensuring every detail meets our exacting requirements",
      icon: "Shield",
      details: "Multi-stage quality checks from material sourcing to final installation"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-accent/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <img 
              src="/assets/images/qaaaa.png" 
              alt="MANAGOODU" 
              className="w-12 h-12 object-contain"
            />
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Craft Excellence
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            Our signature design elements and meticulous attention to detail 
            define the MANAGOODU approach to luxury interior design.
          </p>
        </div>

        {/* Interactive Craft Elements */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Element Cards */}
          <div className="space-y-6">
            {craftElements.map((element, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                  activeElement === index
                    ? 'bg-accent/10 border-accent/20 shadow-elevation'
                    : 'bg-surface border-border/10 hover:bg-accent/5'
                }`}
                onClick={() => setActiveElement(index)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    activeElement === index ? 'bg-accent text-accent-foreground' : 'bg-accent/10 text-accent'
                  }`}>
                    <Icon name={element.icon} size={24} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className={`font-playfair text-xl font-semibold mb-2 transition-colors ${
                      activeElement === index ? 'text-primary' : 'text-primary/80'
                    }`}>
                      {element.title}
                    </h3>
                    <p className="font-inter text-muted mb-3">
                      {element.description}
                    </p>
                    
                    {activeElement === index && (
                      <div className="mt-4 p-4 bg-accent/5 rounded-lg">
                        <p className="font-inter text-sm text-foreground leading-relaxed">
                          {element.details}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <Icon 
                    name={activeElement === index ? "ChevronUp" : "ChevronDown"} 
                    size={20} 
                    className="text-accent" 
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right: Visual Showcase */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-accent/10 to-accent/20 rounded-2xl p-8 flex items-center justify-center">
              {/* Material Texture Preview */}
              <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22rgba(212%2C175%2C55%2C0.2)%22%20fill-opacity%3D%220.4%22%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2220%22%20r%3D%224%22/%3E%3Ccircle%20cx%3D%2240%22%20cy%3D%2240%22%20r%3D%226%22/%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2240%22%20r%3D%223%22/%3E%3Ccircle%20cx%3D%2240%22%20cy%3D%2220%22%20r%3D%225%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30 rounded-xl"></div>
                
                {/* Central Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center shadow-elevation">
                    <Icon name={craftElements[activeElement].icon} size={36} className="text-accent" />
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-8 left-8 w-16 h-16 bg-surface/80 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-elevation">
                  <Icon name="Sparkles" size={20} className="text-accent" />
                </div>
                
                <div className="absolute bottom-8 right-8 w-16 h-16 bg-surface/80 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-elevation">
                  <Icon name="Award" size={20} className="text-accent" />
                </div>
                
                <div className="absolute top-1/2 right-4 w-12 h-12 bg-surface/80 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-elevation transform -translate-y-1/2">
                  <Icon name="Star" size={16} className="text-accent" />
                </div>
              </div>
            </div>
            
            {/* Process Steps */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {['Concept', 'Craft', 'Create'].map((step, index) => (
                <div key={step} className="text-center">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="font-playfair font-bold text-accent text-sm">{index + 1}</span>
                  </div>
                  <span className="font-inter text-sm text-muted">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Statistics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '500+', label: 'Artisan Partners' },
            { number: '50+', label: 'Premium Materials' },
            { number: '15+', label: 'Years of Excellence' },
            { number: '100%', label: 'Quality Guaranteed' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-playfair text-3xl font-bold text-accent mb-2">{stat.number}</div>
              <div className="font-inter text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftExcellence;