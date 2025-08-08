import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TestimonialTicker = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Tech Executive",
      location: "Manhattan",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      content: "HitsPerfect transformed our apartment into a sanctuary that perfectly reflects our lifestyle. The attention to detail is extraordinary.",
      rating: 5,
      project: "Modern Penthouse Renovation",
      transformation: "Living Room & Kitchen"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Investment Banker",
      location: "Brooklyn Heights",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      content: "Working with HitsPerfect was like having a personal curator for our home. Every piece tells a story and serves a purpose.",
      rating: 5,
      project: "Luxury Townhouse Design",
      transformation: "Full Home Makeover"
    },
    {
      id: 3,
      name: "Emma Thompson",
      role: "Creative Director",
      location: "Upper East Side",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      content: "They didn\'t just redesign our space—they understood our vision and elevated it beyond what we imagined possible.",
      rating: 5,
      project: "Artist Loft Transformation",
      transformation: "Studio & Living Space"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Entrepreneur",
      location: "Tribeca",
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      content: "The ROI on our interior design investment was immediate. Our home value increased significantly, and our quality of life improved dramatically.",
      rating: 5,
      project: "Executive Home Office",
      transformation: "Office & Entertainment Area"
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "Fashion Designer",
      location: "SoHo",
      avatar: "https://randomuser.me/api/portraits/women/35.jpg",
      content: "HitsPerfect has an incredible ability to blend functionality with beauty. Our home is now a perfect reflection of our aesthetic.",
      rating: 5,
      project: "Designer Loft Renovation",
      transformation: "Bedroom & Workspace"
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Architect",
      location: "Chelsea",
      avatar: "https://randomuser.me/api/portraits/men/42.jpg",
      content: "As an architect, I'm particular about design. HitsPerfect exceeded my expectations with their innovative approach and flawless execution.",
      rating: 5,
      project: "Modern Family Home",
      transformation: "Kitchen & Dining Room"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 lg:py-24 bg-amber-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Client Transformations
          </h2>
          <p className="font-inter text-lg text-muted max-w-2xl mx-auto">
            Discover how we've elevated the lives of our clients through thoughtful design
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {/* Testimonial Card */}
            <div className="bg-surface rounded-2xl p-8 lg:p-12 shadow-elevation relative">
              {/* Quote Icon */}
              <div className="absolute top-6 left-6 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="Quote" size={24} color="var(--color-accent)" />
              </div>

              {/* Rating Stars */}
              <div className="flex items-center justify-center mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={20}
                    color="var(--color-accent)"
                    className="fill-current"
                  />
                ))}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-center mb-8">
                <p className="font-inter text-xl lg:text-2xl text-foreground leading-relaxed italic">
                  "{currentTestimonial.content}"
                </p>
              </blockquote>

              {/* Client Info */}
              <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-8">
                {/* Avatar and Basic Info */}
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-surface flex items-center justify-center">
                      <Icon name="Check" size={12} color="white" strokeWidth={3} />
                    </div>
                  </div>
                  <div className="text-center lg:text-left">
                    <h4 className="font-inter font-semibold text-lg text-foreground">
                      {currentTestimonial.name}
                    </h4>
                    <p className="font-inter text-muted">
                      {currentTestimonial.role}
                    </p>
                    <p className="font-inter text-sm text-muted flex items-center justify-center lg:justify-start">
                      <Icon name="MapPin" size={14} className="mr-1" />
                      {currentTestimonial.location}
                    </p>
                  </div>
                </div>

                {/* Project Details */}
                <div className="text-center lg:text-left border-t lg:border-t-0 lg:border-l border-border pt-4 lg:pt-0 lg:pl-8">
                  <p className="font-inter font-medium text-foreground mb-1">
                    {currentTestimonial.project}
                  </p>
                  <p className="font-inter text-sm text-muted">
                    {currentTestimonial.transformation}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex items-center justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 h-3 bg-accent rounded-full' :'w-3 h-3 bg-muted rounded-full hover:bg-accent/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Floating Testimonial Ticker */}
        <div className="mt-16 relative overflow-hidden">
          <div className="flex items-center space-x-8 animate-scroll">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <motion.div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 bg-surface rounded-xl p-6 shadow-elevation min-w-[300px] lg:min-w-[400px]"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start space-x-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h5 className="font-inter font-semibold text-foreground">
                        {testimonial.name}
                      </h5>
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={14}
                            color="var(--color-accent)"
                            className="fill-current"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="font-inter text-sm text-muted line-clamp-3">
                      {testimonial.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="font-inter text-lg text-muted mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have elevated their living experience with HitsPerfect Interiors
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => window.location.href = '/consultation-booking-system'}
              className="bg-accent hover:bg-cta text-accent-foreground px-8 py-4 rounded-lg font-inter font-medium transition-colors duration-300 shadow-elevation"
            >
              Book Your Consultation
            </button>
            <button
              onClick={() => window.location.href = '/project-transformations-gallery'}
              className="border border-accent/30 text-accent hover:bg-accent/10 px-8 py-4 rounded-lg font-inter font-medium transition-colors duration-300"
            >
              View More Projects
            </button>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default TestimonialTicker;