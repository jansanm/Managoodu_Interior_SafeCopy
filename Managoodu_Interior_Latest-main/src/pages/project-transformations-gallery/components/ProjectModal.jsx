import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectModal = ({ project, isOpen, onClose, onNavigate }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBefore, setShowBefore] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  const allImages = [
    { type: 'before', src: project.beforeImage, alt: 'Before transformation' },
    { type: 'after', src: project.afterImage, alt: 'After transformation' },
    ...project.additionalImages.map((img, idx) => ({
      type: 'detail',
      src: img,
      alt: `Detail view ${idx + 1}`
    }))
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const toggleBeforeAfter = () => {
    setShowBefore(!showBefore);
  };

  const startSlideshow = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(nextImage, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm"
          onClick={onClose}
        >
          <div className="absolute inset-0 overflow-y-auto">
            <div className="min-h-full flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-card rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <div>
                    <h2 className="font-playfair text-2xl font-semibold text-foreground">
                      {project.title}
                    </h2>
                    <p className="text-muted mt-1">{project.location}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      iconName={isPlaying ? 'Pause' : 'Play'}
                      onClick={startSlideshow}
                      className="text-muted hover:text-foreground"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      iconName="X"
                      onClick={onClose}
                      className="text-muted hover:text-foreground"
                    />
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row">
                  {/* Image Gallery */}
                  <div className="lg:w-2/3 relative">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      {/* Main Image */}
                      <Image
                        src={allImages[currentImageIndex]?.src}
                        alt={allImages[currentImageIndex]?.alt}
                        className="w-full h-full object-cover"
                      />

                      {/* Before/After Toggle for main images */}
                      {(allImages[currentImageIndex]?.type === 'before' || 
                        allImages[currentImageIndex]?.type === 'after') && (
                        <div className="absolute inset-0">
                          <div className="relative w-full h-full overflow-hidden">
                            <Image
                              src={showBefore ? project.beforeImage : project.afterImage}
                              alt={showBefore ? 'Before' : 'After'}
                              className="w-full h-full object-cover transition-all duration-500"
                            />
                            <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                              {showBefore ? 'Before' : 'After'}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Navigation Arrows */}
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-primary/80 backdrop-blur-sm text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                      >
                        <Icon name="ChevronLeft" size={20} />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-primary/80 backdrop-blur-sm text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                      >
                        <Icon name="ChevronRight" size={20} />
                      </button>

                      {/* Before/After Toggle Button */}
                      {(allImages[currentImageIndex]?.type === 'before' || 
                        allImages[currentImageIndex]?.type === 'after') && (
                        <button
                          onClick={toggleBeforeAfter}
                          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-cta transition-colors duration-200"
                        >
                          {showBefore ? 'Show After' : 'Show Before'}
                        </button>
                      )}
                    </div>

                    {/* Image Thumbnails */}
                    <div className="flex space-x-2 p-4 overflow-x-auto">
                      {allImages.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                            idx === currentImageIndex
                              ? 'border-accent' :'border-transparent hover:border-border'
                          }`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="lg:w-1/3 p-6 overflow-y-auto max-h-[60vh] lg:max-h-none">
                    {/* Project Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-background rounded-lg p-3">
                        <div className="flex items-center space-x-2 text-muted mb-1">
                          <Icon name="Calendar" size={16} />
                          <span className="text-sm">Duration</span>
                        </div>
                        <p className="font-medium text-foreground">{project.duration}</p>
                      </div>
                      <div className="bg-background rounded-lg p-3">
                        <div className="flex items-center space-x-2 text-muted mb-1">
                          <Icon name="Square" size={16} />
                          <span className="text-sm">Area</span>
                        </div>
                        <p className="font-medium text-foreground">{project.area}</p>
                      </div>
                      <div className="bg-background rounded-lg p-3">
                        <div className="flex items-center space-x-2 text-muted mb-1">
                          <Icon name="DollarSign" size={16} />
                          <span className="text-sm">Budget</span>
                        </div>
                        <p className="font-medium text-foreground">{project.budgetRange}</p>
                      </div>
                      <div className="bg-background rounded-lg p-3">
                        <div className="flex items-center space-x-2 text-muted mb-1">
                          <Icon name="Users" size={16} />
                          <span className="text-sm">Team</span>
                        </div>
                        <p className="font-medium text-foreground">{project.teamSize}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                      <h3 className="font-playfair text-lg font-semibold text-foreground mb-3">
                        Project Story
                      </h3>
                      <p className="text-foreground/80 leading-relaxed">
                        {project.fullDescription}
                      </p>
                    </div>

                    {/* Design Challenges */}
                    <div className="mb-6">
                      <h3 className="font-playfair text-lg font-semibold text-foreground mb-3">
                        Design Challenges
                      </h3>
                      <ul className="space-y-2">
                        {project.challenges.map((challenge, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                            <span className="text-foreground/80 text-sm">{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Client Testimonial */}
                    <div className="mb-6 bg-accent/5 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <Image
                          src={project.client.avatar}
                          alt={project.client.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-foreground">{project.client.name}</p>
                          <p className="text-muted text-sm">{project.client.role}</p>
                        </div>
                      </div>
                      <p className="text-foreground/80 italic text-sm leading-relaxed">
                        "{project.client.testimonial}"
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Button
                        variant="default"
                        fullWidth
                        iconName="Calendar"
                        iconPosition="left"
                        className="bg-accent hover:bg-cta text-accent-foreground"
                        onClick={() => window.location.href = '/consultation-booking-system'}
                      >
                        Book Similar Consultation
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="Share2"
                        iconPosition="left"
                        onClick={() => navigator.share?.({ 
                          title: project.title, 
                          url: window.location.href 
                        })}
                      >
                        Share Project
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;