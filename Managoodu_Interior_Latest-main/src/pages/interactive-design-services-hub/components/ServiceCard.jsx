import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ServiceCard = ({ service, onExplore }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-card rounded-2xl overflow-hidden shadow-elevation hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
        
        {/* Service Badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-accent/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-accent-foreground">{service.category}</span>
          </div>
        </div>

        {/* Interactive Badge */}
        {service.hasConfigurator && (
          <div className="absolute top-4 right-4">
            <div className="bg-success/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
              <Icon name="Zap" size={12} className="text-white" />
              <span className="text-xs font-medium text-white">Interactive</span>
            </div>
          </div>
        )}

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-accent/20 backdrop-blur-sm transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              variant="default"
              size="sm"
              iconName="ArrowRight"
              iconPosition="right"
              className="bg-white/90 text-primary hover:bg-white"
              onClick={() => onExplore(service)}
            >
              Explore Service
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name={service.icon} size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-playfair text-xl font-semibold text-primary mb-1">
                {service.title}
              </h3>
              <div className="flex items-center space-x-2 text-sm text-muted">
                <Icon name="Clock" size={14} />
                <span>{service.duration}</span>
                <span>•</span>
                <span>{service.priceRange}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Features */}
        <div className="space-y-2 mb-6">
          {service.features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Check" size={14} className="text-success" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            className="flex-1 border-accent/20 text-accent hover:bg-accent/10"
            onClick={() => onExplore(service)}
          >
            View Details
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Calendar"
            iconPosition="left"
            className="flex-1 bg-accent hover:bg-cta text-accent-foreground"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;