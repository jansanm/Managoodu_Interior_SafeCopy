import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PortfolioCard = ({ project, onSelect, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.2,
        ease: [0.25, 0.25, 0, 1]
      }
    }
  };

  const imageVariants = {
    rest: { scale: 1, filter: 'grayscale(0%)' },
    hover: { 
      scale: 1.05, 
      filter: 'grayscale(0%) contrast(1.1) brightness(1.1)',
      transition: { duration: 0.6, ease: [0.25, 0.25, 0, 1] }
    }
  };

  const overlayVariants = {
    rest: { opacity: 0 },
    hover: { 
      opacity: 1,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
    >
      <div className="bg-surface rounded-2xl overflow-hidden shadow-elevation-soft hover:shadow-elevation-strong transition-all duration-500">
        {/* Hero Image Container */}
        <div className="relative h-80 md:h-96 overflow-hidden">
          <motion.div
            variants={imageVariants}
            animate={isHovered ? 'hover' : 'rest'}
            className="w-full h-full"
          >
            <img
              src={project.heroImage}
              alt={project.title}
              className={`w-full h-full object-cover transition-opacity duration-500 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted/20 animate-pulse" />
            )}
          </motion.div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
          
          {/* Hover Overlay */}
          <motion.div
            variants={overlayVariants}
            animate={isHovered ? 'hover' : 'rest'}
            className="absolute inset-0 bg-accent/20 backdrop-blur-sm"
          />
          
          {/* Category Badge */}
          <div className="absolute top-6 left-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-surface/90 text-foreground backdrop-blur-sm">
              {project.category.split('-').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
              ).join(' ')}
            </span>
          </div>
          
          {/* Quick Stats */}
          <div className="absolute top-6 right-6 flex items-center space-x-2">
            <div className="flex items-center space-x-1 px-2 py-1 rounded-full bg-surface/90 backdrop-blur-sm">
              <Icon name="Clock" size={12} className="text-accent" />
              <span className="text-xs font-medium text-foreground">{project.timeline}</span>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 rounded-full bg-surface/90 backdrop-blur-sm">
              <Icon name="DollarSign" size={12} className="text-accent" />
              <span className="text-xs font-medium text-foreground">{project.budget}</span>
            </div>
          </div>
          
          {/* Hover Actions */}
          <motion.div
            variants={overlayVariants}
            animate={isHovered ? 'hover' : 'rest'}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Button
              variant="default"
              size="lg"
              iconName="Eye"
              iconPosition="left"
              className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation transform hover:scale-105 transition-transform duration-300"
            >
              Explore Project
            </Button>
          </motion.div>
        </div>
        
        {/* Content */}
        <div className="p-8">
          {/* Title & Subtitle */}
          <div className="mb-6">
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <p className="font-inter text-muted italic">
              {project.subtitle}
            </p>
          </div>
          
          {/* Location */}
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="MapPin" size={16} className="text-accent" />
            <span className="font-inter text-sm text-muted">{project.location}</span>
          </div>
          
          {/* Vision Statement Preview */}
          <p className="font-inter text-foreground leading-relaxed mb-6 line-clamp-3">
            {project.visionStatement}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags?.slice(0, 3).map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-accent/10 text-accent"
              >
                {tag}
              </span>
            ))}
            {project.tags?.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted/10 text-muted">
                +{project.tags.length - 3} more
              </span>
            )}
          </div>
          
          {/* Project Stats */}
          <div className="flex items-center justify-between pt-6 border-t border-border/20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Icon name="Home" size={16} className="text-muted" />
                <span className="text-sm text-muted capitalize">
                  {project.roomType.replace('-', ' ')}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="BarChart" size={16} className="text-muted" />
                <span className="text-sm text-muted capitalize">{project.complexity}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <div className="flex">
                {[...Array(5)].map((_, starIndex) => (
                  <Icon
                    key={starIndex}
                    name="Star"
                    size={14}
                    className={`${
                      starIndex < project.clientTestimonial.rating
                        ? 'text-accent fill-current' :'text-muted/30'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground ml-1">
                {project.clientTestimonial.rating}.0
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard;