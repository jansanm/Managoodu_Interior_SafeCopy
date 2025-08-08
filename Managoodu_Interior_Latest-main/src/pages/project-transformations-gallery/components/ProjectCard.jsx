import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onViewDetails, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-card rounded-2xl overflow-hidden shadow-elevation hover:shadow-2xl transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        <Image
          src={project.beforeImage}
          alt={`${project.title} - Before transformation`}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Overlay with After Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-background/20 to-background/80"
        >
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <Image
              src={project.afterImage}
              alt={`${project.title} - After transformation`}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
              After
            </div>
          </div>
        </motion.div>

        {/* Project Type Badge */}
        <div className="absolute top-4 left-4 bg-primary/80 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
          {project.roomType}
        </div>

        {/* Budget Range */}
        <div className="absolute bottom-4 left-4 bg-success/80 backdrop-blur-sm text-success-foreground px-3 py-1 rounded-full text-xs font-medium">
          {project.budgetRange}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-playfair text-xl font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-muted text-sm">{project.location}</p>
          </div>
          <div className="flex items-center space-x-1 text-accent">
            {[...Array(5)].map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={14}
                className={i < project.rating ? 'fill-current' : 'stroke-current'}
              />
            ))}
          </div>
        </div>

        <p className="text-foreground/80 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Style Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.styles.slice(0, 2).map((style, idx) => (
            <span
              key={idx}
              className="bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-medium"
            >
              {style}
            </span>
          ))}
          {project.styles.length > 2 && (
            <span className="text-muted text-xs px-2 py-1">
              +{project.styles.length - 2} more
            </span>
          )}
        </div>

        {/* Project Stats */}
        <div className="flex items-center justify-between text-sm text-muted mb-4">
          <div className="flex items-center space-x-1">
            <Icon name="Calendar" size={14} />
            <span>{project.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Square" size={14} />
            <span>{project.area}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{project.teamSize}</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="MessageSquare"
          iconPosition="left"
          onClick={() => onViewDetails(project)}
          className="group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300"
        >
          Get Quote
        </Button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;