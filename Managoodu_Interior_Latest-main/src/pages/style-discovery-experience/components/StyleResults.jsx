import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StyleResults = ({ styleProfile, onStartOver, onBookConsultation, onExploreProjects }) => {
  const { primaryStyle, secondaryStyle, colorPalette, designerMatch, recommendations } = styleProfile;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
          <Icon name="Sparkles" size={20} className="text-accent" />
          <span className="text-accent font-medium">Your Style Profile</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-playfair font-semibold text-foreground mb-4">
          {primaryStyle.name} with {secondaryStyle.name} Influences
        </h1>
        <p className="text-xl text-muted max-w-3xl mx-auto">
          {primaryStyle.description}
        </p>
      </div>

      {/* Style Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-playfair font-semibold text-foreground mb-4">
              Your Design DNA
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-surface rounded-xl border border-border">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="Palette" size={20} className="text-accent" />
                  <span className="font-medium text-foreground">Primary Style</span>
                </div>
                <p className="text-muted">{primaryStyle.characteristics}</p>
              </div>
              <div className="p-4 bg-surface rounded-xl border border-border">
                <div className="flex items-center space-x-3 mb-2">
                  <Icon name="Layers" size={20} className="text-accent" />
                  <span className="font-medium text-foreground">Secondary Influences</span>
                </div>
                <p className="text-muted">{secondaryStyle.characteristics}</p>
              </div>
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <h4 className="text-lg font-medium text-foreground mb-3">Your Color Palette</h4>
            <div className="flex space-x-3">
              {colorPalette.map((color, index) => (
                <div key={index} className="text-center">
                  <div
                    className="w-12 h-12 rounded-full border-2 border-border shadow-sm"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-xs text-muted mt-1 block">{color.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-xl overflow-hidden">
            <Image
              src={primaryStyle.inspirationImage}
              alt={`${primaryStyle.name} inspiration`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl" />
          <div className="absolute bottom-4 left-4 text-white">
            <p className="text-sm opacity-90">Inspiration Room</p>
            <p className="font-medium">{primaryStyle.name} Living Space</p>
          </div>
        </div>
      </div>

      {/* Designer Match */}
      <div className="bg-surface rounded-2xl p-8 border border-border">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Users" size={24} className="text-accent" />
          <h3 className="text-2xl font-playfair font-semibold text-foreground">
            Your Designer Match
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <div className="relative">
              <Image
                src={designerMatch.avatar}
                alt={designerMatch.name}
                className="w-full aspect-square object-cover rounded-xl"
              />
              <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                {designerMatch.matchPercentage}% Match
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <div>
              <h4 className="text-xl font-medium text-foreground">{designerMatch.name}</h4>
              <p className="text-accent font-medium">{designerMatch.title}</p>
            </div>
            
            <p className="text-muted">{designerMatch.bio}</p>
            
            <div className="space-y-2">
              <p className="font-medium text-foreground">Signature Styles:</p>
              <div className="flex flex-wrap gap-2">
                {designerMatch.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-playfair font-semibold text-foreground mb-2">
              Projects That Match Your Style
            </h3>
            <p className="text-muted">
              Explore transformations that align with your design preferences
            </p>
          </div>
          <Button
            variant="outline"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={onExploreProjects}
          >
            View All Projects
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((project) => (
            <div
              key={project.id}
              className="group bg-surface rounded-xl overflow-hidden border border-border hover:shadow-elevation transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-accent font-medium bg-accent/10 px-2 py-1 rounded-full">
                    {project.style}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-accent fill-current" />
                    <span className="text-sm text-muted">{project.matchScore}% match</span>
                  </div>
                </div>
                <h4 className="font-medium text-foreground mb-1">{project.title}</h4>
                <p className="text-sm text-muted">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t border-border">
        <Button
          variant="default"
          size="lg"
          iconName="Calendar"
          iconPosition="left"
          onClick={onBookConsultation}
          className="bg-accent hover:bg-cta text-accent-foreground"
        >
          Book Free Consultation
        </Button>
        <Button
          variant="outline"
          size="lg"
          iconName="Download"
          iconPosition="left"
        >
          Download Style Guide
        </Button>
        <Button
          variant="ghost"
          size="lg"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={onStartOver}
        >
          Retake Quiz
        </Button>
      </div>
    </div>
  );
};

export default StyleResults;