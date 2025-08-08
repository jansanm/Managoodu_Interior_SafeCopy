import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

// Import images for The Sharma Family
import beforeImage1 from '../Client_Lifestyle_Transformation/Before_1.png';
import afterImage1 from '../Client_Lifestyle_Transformation/After_1.png';

// Import images for Rajesh & Priya
import beforeImage2 from '../Client_Lifestyle_Transformation/Before_2.png';
import afterImage2 from '../Client_Lifestyle_Transformation/After_2.png';

// Import images for The Menon Residence
import beforeImage3 from '../Client_Lifestyle_Transformation/Before_3.png';
import afterImage3 from '../Client_Lifestyle_Transformation/After_3.png';

const ClientTransformations = () => {
  const [activeTransformation, setActiveTransformation] = useState(0);
  const intervalRef = React.useRef(null);
  
  // Auto-switch between transformations every 10 seconds
  React.useEffect(() => {
    const startAutoSwitch = () => {
      // Clear any existing interval
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      // Set new interval
      intervalRef.current = setInterval(() => {
        setActiveTransformation(prev => (prev + 1) % transformations.length);
      }, 10000); // 10 seconds
    };
    
    // Start the auto-switch
    startAutoSwitch();
    
    // Clean up the interval on component unmount
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []); // Empty dependency array means this effect runs once on mount

  const transformations = [
    {
      client: "The Sharma Family",
      location: "Bangalore",
      project: "Tech Executive's Modern Haven",
      beforeStory: "A sterile corporate apartment lacking personality and warmth, with generic furniture and no connection to their cultural heritage.",
      afterStory: "A sophisticated blend of contemporary minimalism and Indian craftsmanship, featuring custom brass accents and handwoven textiles that celebrate their roots.",
      emotionalImpact: "From feeling like guests in their own home to experiencing deep sense of belonging and pride in their space.",
      testimonial: "MANAGOODU didn't just design our home; they helped us rediscover our identity within modern luxury.",
      metrics: {
        satisfaction: "100%",
        timelineAdherence: "On Schedule", 
        budgetEfficiency: "Within Budget",
        designInnovation: "Award Winner"
      },
      beforeImage: beforeImage1,
      afterImage: afterImage1
    },
    {
      client: "Rajesh & Priya",
      location: "Chennai", 
      project: "Traditional Tamil Heritage Villa",
      beforeStory: "An old family villa with beautiful bones but outdated interiors that didn't honor the architectural heritage while meeting modern needs.",
      afterStory: "A masterful restoration that preserves traditional Chettinad elements while introducing contemporary comfort and smart home technology.",
      emotionalImpact: "From feeling burdened by maintenance to celebrating their heritage as a source of daily inspiration and family gathering.",
      testimonial: "They transformed our ancestral home into a living museum that's also perfectly functional for our modern lifestyle.",
      metrics: {
        satisfaction: "100%",
        timelineAdherence: "Ahead of Schedule",
        budgetEfficiency: "15% Under Budget", 
        designInnovation: "Heritage Preservation Award"
      },
      beforeImage: beforeImage2,
      afterImage: afterImage2
    },
    {
      client: "The Menon Residence",
      location: "Kochi",
      project: "Backwater Contemporary Luxury",
      beforeStory: "A waterfront property with stunning views but interiors that blocked natural light and failed to capitalize on the serene backwater setting.",
      afterStory: "An open, flowing design that brings the outdoors in, featuring sustainable materials and panoramic windows that frame the backwater landscape.",
      emotionalImpact: "From feeling disconnected from nature to experiencing daily meditation and tranquility through thoughtful design.",
      testimonial: "Every morning feels like a retreat. MANAGOODU created a sanctuary that nurtures our souls.",
      metrics: {
        satisfaction: "100%",
        timelineAdherence: "On Schedule",
        budgetEfficiency: "Within Budget",
        designInnovation: "Sustainability Excellence"
      },
      beforeImage: beforeImage3,
      afterImage: afterImage3
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-accent/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Client Lifestyle Transformations
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            Beyond aesthetic changes, we create emotional transformations that 
            enhance daily life, celebrate heritage, and nurture wellbeing.
          </p>
        </div>

        {/* Transformation Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {transformations.map((transformation, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.preventDefault();
                setActiveTransformation(index);
                // Reset the auto-switch timer on manual selection
                if (intervalRef.current) clearInterval(intervalRef.current);
                intervalRef.current = setInterval(() => {
                  setActiveTransformation(prev => (prev + 1) % transformations.length);
                }, 10000);
              }}
              className={`flex flex-col items-center p-6 rounded-2xl transition-all duration-300 ${
                activeTransformation === index
                  ? 'bg-accent text-accent-foreground shadow-elevation scale-105'
                  : 'bg-surface text-muted hover:text-accent hover:bg-accent/10 border border-border/10'
              }`}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/30 rounded-full flex items-center justify-center mb-3">
                <Icon name="Home" size={24} className={activeTransformation === index ? 'text-accent-foreground' : 'text-accent'} />
              </div>
              <div className="text-center">
                <div className="font-inter font-semibold text-sm mb-1">{transformation.client}</div>
                <div className="font-inter text-xs opacity-75">{transformation.location}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Active Transformation Content */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Transformation Story */}
          <div className="space-y-8">
            {/* Project Header */}
            <div>
              <h3 className="font-playfair text-3xl font-bold text-primary mb-2">
                {transformations[activeTransformation].project}
              </h3>
              <div className="flex items-center space-x-4 text-accent">
                <Icon name="MapPin" size={16} />
                <span className="font-inter font-medium">{transformations[activeTransformation].location}</span>
                <Icon name="Users" size={16} />
                <span className="font-inter font-medium">{transformations[activeTransformation].client}</span>
              </div>
            </div>

            {/* Before & After Stories */}
            <div className="space-y-6">
              {/* Before */}
              <div className="bg-surface rounded-2xl p-6 border border-border/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-error/10 rounded-full flex items-center justify-center">
                    <Icon name="AlertCircle" size={16} className="text-error" />
                  </div>
                  <h4 className="font-playfair text-lg font-semibold text-primary">Before</h4>
                </div>
                <p className="font-inter text-muted leading-relaxed">
                  {transformations[activeTransformation].beforeStory}
                </p>
              </div>

              {/* After */}
              <div className="bg-surface rounded-2xl p-6 border border-accent/20">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                  </div>
                  <h4 className="font-playfair text-lg font-semibold text-primary">After</h4>
                </div>
                <p className="font-inter text-muted leading-relaxed">
                  {transformations[activeTransformation].afterStory}
                </p>
              </div>
            </div>

            {/* Emotional Impact */}
            <div className="bg-accent/5 rounded-2xl p-6 border-l-4 border-accent">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="Heart" size={20} className="text-accent" />
                <h4 className="font-playfair text-lg font-semibold text-primary">Emotional Impact</h4>
              </div>
              <p className="font-inter text-foreground leading-relaxed">
                {transformations[activeTransformation].emotionalImpact}
              </p>
            </div>

            {/* Client Testimonial */}
            <div className="bg-surface rounded-2xl p-6 shadow-elevation">
              <Icon name="Quote" size={24} className="text-accent mb-4" />
              <p className="font-inter text-lg text-primary italic leading-relaxed mb-4">
                "{transformations[activeTransformation].testimonial}"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Icon name="User" size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-inter font-semibold text-primary text-sm">
                    {transformations[activeTransformation].client}
                  </div>
                  <div className="font-inter text-muted text-xs">
                    {transformations[activeTransformation].location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Project Metrics & Visuals */}
          <div className="space-y-8">
            {/* Project Metrics */}
            <div className="bg-surface rounded-2xl p-8 shadow-elevation">
              <h4 className="font-playfair text-xl font-semibold text-primary mb-6 text-center">
                Project Excellence Metrics
              </h4>
              
              <div className="grid grid-cols-2 gap-6">
                {Object.entries(transformations[activeTransformation].metrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon 
                        name={
                          key === 'satisfaction' ? 'Star' :
                          key === 'timelineAdherence' ? 'Clock' :
                          key === 'budgetEfficiency'? 'DollarSign' : 'Award'
                        } 
                        size={24} 
                        className="text-accent" 
                      />
                    </div>
                    <div className="font-playfair text-lg font-bold text-accent mb-1">{value}</div>
                    <div className="font-inter text-xs text-muted capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Showcase */}
            <div className="aspect-square bg-gradient-to-br from-accent/10 to-accent/20 rounded-2xl p-8 relative overflow-hidden">
              {/* Before/After Visual Representation */}
              <div className="relative h-full">
                <div className="absolute inset-0 grid grid-cols-2 gap-4">
                  {/* Before Side */}
                  <div className="relative bg-surface/80 backdrop-blur-sm rounded-xl overflow-hidden border border-border/20">
                    {transformations[activeTransformation].beforeImage && (
                      <img 
                        src={transformations[activeTransformation].beforeImage} 
                        alt="Before transformation"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-center">
                      <span className="font-inter text-sm font-medium">Before</span>
                    </div>
                  </div>
                  
                  {/* After Side */}
                  <div className="relative bg-surface/80 backdrop-blur-sm rounded-xl overflow-hidden border border-accent/20">
                    {transformations[activeTransformation].afterImage && (
                      <img 
                        src={transformations[activeTransformation].afterImage} 
                        alt="After transformation"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-accent/80 text-white p-2 text-center">
                      <span className="font-inter text-sm font-medium">After</span>
                    </div>
                  </div>
                </div>

                {/* Transformation Arrow */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-elevation">
                    <Icon name="ArrowRight" size={24} className="text-accent-foreground" />
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-accent/20 rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 left-6 w-6 h-6 bg-accent/30 rounded-full animate-pulse delay-500"></div>
                <div className="absolute top-1/3 left-4 w-4 h-4 bg-accent/25 rounded-full animate-pulse delay-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTransformations;