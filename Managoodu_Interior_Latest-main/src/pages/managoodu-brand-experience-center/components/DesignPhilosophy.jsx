import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DesignPhilosophy = () => {
  const [activePhilosophy, setActivePhilosophy] = useState(0);

  const philosophies = [
    {
      title: "Cultural Sensitivity",
      subtitle: "Honoring Heritage in Modern Design",
      description: "We believe that great design respects and celebrates cultural heritage while embracing contemporary innovation. Every space tells a story that connects past, present, and future.",
      icon: "Globe",
      principles: [
        "Respect for local architectural traditions",
        "Integration of cultural motifs and patterns", 
        "Use of regional materials and craftsmanship",
        "Celebration of local art and heritage"
      ],
      quote: "Design is not just about aesthetics; it\'s about creating spaces that honor who you are and where you come from."
    },
    {
      title: "Individual Vision",
      subtitle: "Every Client, Every Story Unique",
      description: "We reject one-size-fits-all approaches. Instead, we dive deep into understanding your lifestyle, preferences, and dreams to create spaces that are uniquely yours.",
      icon: "Eye",
      principles: [
        "Comprehensive lifestyle assessment",
        "Personal preference mapping",
        "Custom design solutions",
        "Tailored material and color palettes"
      ],
      quote: "Your space should be as unique as your fingerprint - distinctly and unmistakably yours."
    },
    {
      title: "Innovative Solutions",
      subtitle: "Pushing Boundaries of Possibility", 
      description: "Innovation drives everything we do. From smart home integration to sustainable materials, we constantly explore new ways to enhance your living experience.",
      icon: "Lightbulb",
      principles: [
        "Cutting-edge technology integration",
        "Sustainable and eco-friendly materials",
        "Space optimization and functionality",
        "Future-ready design approaches"
      ],
      quote: "True innovation happens when we challenge conventions to create something better than what existed before."
    },
    {
      title: "Emotional Impact",
      subtitle: "Designing for the Heart and Soul",
      description: "Beyond beautiful aesthetics, we design for emotional resonance. Every space should evoke feelings of joy, comfort, inspiration, and belonging.",
      icon: "Heart",
      principles: [
        "Emotional journey mapping",
        "Mood and atmosphere creation",
        "Sensory design considerations",
        "Well-being and comfort optimization"
      ],
      quote: "The most successful spaces are those that not only look beautiful but make you feel truly at home."
    }
  ];

  return (
    <section className="py-20 bg-surface">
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
            Our Design Philosophy
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            How MANAGOODU interprets individual visions through expert craftsmanship, 
            cultural sensitivity, and innovative solutions that transform lives.
          </p>
        </div>

        {/* Philosophy Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {philosophies.map((philosophy, index) => (
            <button
              key={index}
              onClick={() => setActivePhilosophy(index)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all duration-300 ${
                activePhilosophy === index
                  ? 'bg-accent text-accent-foreground shadow-elevation'
                  : 'bg-background text-muted hover:text-accent hover:bg-accent/10 border border-border/10'
              }`}
            >
              <Icon name={philosophy.icon} size={20} />
              <div className="text-left">
                <div className="font-inter font-semibold text-sm">{philosophy.title}</div>
                <div className="font-inter text-xs opacity-75">{philosophy.subtitle}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Active Philosophy Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Philosophy Details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center">
                  <Icon name={philosophies[activePhilosophy].icon} size={32} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-playfair text-3xl font-bold text-primary">
                    {philosophies[activePhilosophy].title}
                  </h3>
                  <p className="font-inter text-accent font-medium">
                    {philosophies[activePhilosophy].subtitle}
                  </p>
                </div>
              </div>
              
              <p className="font-inter text-lg text-muted leading-relaxed">
                {philosophies[activePhilosophy].description}
              </p>
            </div>

            {/* Core Principles */}
            <div>
              <h4 className="font-playfair text-xl font-semibold text-primary mb-6">
                Core Principles
              </h4>
              <div className="space-y-4">
                {philosophies[activePhilosophy].principles.map((principle, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center mt-1">
                      <Icon name="Check" size={14} className="text-accent" />
                    </div>
                    <span className="font-inter text-foreground leading-relaxed">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Philosophy Quote */}
            <div className="bg-accent/5 rounded-2xl p-6 border-l-4 border-accent">
              <Icon name="Quote" size={24} className="text-accent mb-3" />
              <p className="font-inter text-lg text-primary italic leading-relaxed">
                "{philosophies[activePhilosophy].quote}"
              </p>
            </div>
          </div>

          {/* Right: Visual Representation */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-accent/10 to-accent/20 rounded-3xl p-8 overflow-hidden">
              {/* Central Icon */}
              <div className="relative h-full flex items-center justify-center">
                <div className="w-32 h-32 bg-surface rounded-full flex items-center justify-center shadow-elevation-lg">
                  <Icon name={philosophies[activePhilosophy].icon} size={48} className="text-accent" />
                </div>

                {/* Orbiting Elements */}
                {philosophies[activePhilosophy].principles.map((_, index) => {
                  const angle = (index * 90) + (activePhilosophy * 45);
                  const radius = 120;
                  const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
                  const y = Math.sin((angle - 90) * Math.PI / 180) * radius;
                  
                  return (
                    <div
                      key={index}
                      className="absolute w-12 h-12 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-elevation transition-all duration-1000"
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                        animationDelay: `${index * 0.2}s`
                      }}
                    >
                      <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                    </div>
                  );
                })}

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <pattern id="dots" patternUnits="userSpaceOnUse" width="20" height="20">
                      <circle cx="10" cy="10" r="1" fill="rgba(212,175,55,0.3)" />
                    </pattern>
                  </defs>
                  <circle 
                    cx="50%" 
                    cy="50%" 
                    r="120" 
                    fill="none" 
                    stroke="url(#dots)" 
                    strokeWidth="2"
                    className="animate-spin"
                    style={{ animationDuration: '20s' }}
                  />
                </svg>
              </div>
            </div>

            {/* Philosophy Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-surface rounded-xl p-4 text-center shadow-elevation">
                <div className="font-playfair text-2xl font-bold text-accent mb-1">500+</div>
                <div className="font-inter text-xs text-muted">Projects Inspired</div>
              </div>
              <div className="bg-surface rounded-xl p-4 text-center shadow-elevation">
                <div className="font-playfair text-2xl font-bold text-accent mb-1">15+</div>
                <div className="font-inter text-xs text-muted">Years Refined</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignPhilosophy;