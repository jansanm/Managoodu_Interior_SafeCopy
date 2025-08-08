import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SimilarProjects = ({ projects, currentProject, onProjectSelect }) => {
  const similarProjects = projects
    .filter(p => p.id !== currentProject?.id)
    .filter(p => 
      p.roomType === currentProject?.roomType || 
      p.styles.some(style => currentProject?.styles.includes(style))
    )
    .slice(0, 3);

  if (similarProjects.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-card rounded-2xl p-8 shadow-elevation"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-playfair text-2xl font-semibold text-foreground">
          Similar Transformations
        </h2>
        <Button
          variant="ghost"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          className="text-accent hover:text-cta"
        >
          View All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {similarProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => onProjectSelect(project)}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
              <Image
                src={project.afterImage}
                alt={`${project.title} transformation`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="bg-primary/80 backdrop-blur-sm text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                    {project.roomType}
                  </div>
                  <div className="flex items-center space-x-1 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={12}
                        className={i < project.rating ? 'fill-current' : 'stroke-current'}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-playfair text-lg font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-muted text-sm">{project.location}</p>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4 text-muted">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>{project.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Square" size={12} />
                    <span>{project.area}</span>
                  </div>
                </div>
                <span className="text-success font-medium">{project.budgetRange}</span>
              </div>

              {/* Style Tags */}
              <div className="flex flex-wrap gap-1">
                {project.styles.slice(0, 2).map((style, idx) => (
                  <span
                    key={idx}
                    className="bg-accent/10 text-accent px-2 py-0.5 rounded text-xs font-medium"
                  >
                    {style}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 text-center bg-gradient-to-r from-accent/5 to-cta/5 rounded-xl p-6"
      >
        <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
          Ready for Your Own Transformation?
        </h3>
        <p className="text-muted mb-4">
          Let our expert designers create a space that reflects your unique style and enhances your daily life.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="default"
            iconName="Calendar"
            iconPosition="left"
            className="bg-accent hover:bg-cta text-accent-foreground"
            onClick={() => window.location.href = '/consultation-booking-system'}
          >
            Book Free Consultation
          </Button>
          <Button
            variant="outline"
            iconName="Palette"
            iconPosition="left"
            className="border-accent text-accent hover:bg-accent/10"
            onClick={() => window.location.href = '/style-discovery-experience'}
          >
            Take Style Quiz
          </Button>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default SimilarProjects;