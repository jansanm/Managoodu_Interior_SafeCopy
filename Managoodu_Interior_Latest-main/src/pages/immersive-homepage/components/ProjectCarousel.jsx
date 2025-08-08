import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectCarousel = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [showBefore, setShowBefore] = useState(true);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const projects = [
    {
      id: 1,
      title: "Home Transformation",
      location: "Hyderabad, Telangana",
      category: "Living Room",
      beforeImage: "/assets/BF_1.png",
      afterImage: "/assets/AF_1.png",
      description: `Transformed a traditional space into a modern sanctuary. Featuring custom furniture and smart lighting systems.`,
      client: "Sarah",
      testimonial: "HitsPerfect didn't just redesign our living room—they transformed how we live and entertain."
    },
    {
      id: 2,
      title: "Kitchen Makeover",
      location: "Banjarahills, Telangana",
      category: "Kitchen",
      beforeImage: "/assets/BF_2.png",
      afterImage: "/assets/AF_2.png",
      description: `Complete kitchen renovation with premium appliances and custom cabinetry. Created an open-concept design perfect for entertaining.`,
      client: "Rakesh and Sowmya",
      testimonial: "The attention to detail and quality of craftsmanship exceeded all our expectations."
    },
    {
      id: 3,
      title: "Bedroom Retreat",
      location: "Chennai, Tamilnadu",
      category: "Bedroom",
      beforeImage: "/assets/BF_3.png",
      afterImage: "/assets/AF_3.png",
      description: `Designed a tranquil bedroom retreat with custom built-ins and luxury finishes. Maximized storage while maintaining elegant aesthetics.`,
      client: "Ramu and Radha",
      testimonial: "My bedroom has become my favorite space in the house—a true personal sanctuary."
    },
    {
      id: 4,
      title: "Executive Home Office",
      location: "Tribeca Loft",
      category: "Office",
      beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
      description: `Created a sophisticated home office that balances productivity with comfort.\nIntegrated advanced technology and ergonomic furniture solutions.\nDesigned flexible spaces for both focused work and video conferences.`,
      budget: "$45,000",
      timeline: "4 weeks",
      client: "James Wilson",
      testimonial: "This office design has significantly improved my productivity and work-life balance."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [projects.length]);

  useEffect(() => {
    const beforeAfterInterval = setInterval(() => {
      setShowBefore(prev => !prev);
    }, 3000);

    return () => clearInterval(beforeAfterInterval);
  }, []);

  // Add auto-looping for the three buttons every 5 seconds
  useEffect(() => {
    const buttonInterval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(buttonInterval);
  }, []);

  const currentProjectData = projects[currentProject];

  return (
    <section id="project-carousel" className="py-20 lg:py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Recent Transformations
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            Discover how we've transformed ordinary spaces into extraordinary experiences for our clients
          </p>
        </motion.div>

        {/* Main Project Display */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Project Image */}
          <motion.div 
            style={{ y }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-elevation">
              <motion.div
                key={`${currentProject}-${showBefore}`}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={showBefore ? currentProjectData.beforeImage : currentProjectData.afterImage}
                  alt={`${currentProjectData.title} - ${showBefore ? 'Before' : 'After'}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Before/After Toggle */}
              <div className="absolute top-4 left-4 glassmorphism rounded-full px-4 py-2">
                <span className="font-inter font-medium text-sm text-foreground">
                  {showBefore ? 'Before' : 'After'}
                </span>
              </div>

              {/* Manual Toggle Button */}
              <button
                onClick={() => setShowBefore(!showBefore)}
                className="absolute bottom-4 right-4 glassmorphism rounded-full p-3 hover:bg-accent/20 transition-colors duration-300"
              >
                <Icon name="RotateCcw" size={20} color="var(--color-foreground)" />
              </button>
            </div>

            {/* Project Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-amber-50 rounded-xl">
                <h3 className="font-playfair text-xl font-bold text-primary mb-2">Modern Minimalist</h3>
                <p className="text-muted text-sm">Clean lines, open spaces</p>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-xl">
                <h3 className="font-playfair text-xl font-bold text-primary mb-2">Scandinavian</h3>
                <p className="text-muted text-sm">Warm woods, cozy textures</p>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-xl">
                <h3 className="font-playfair text-xl font-bold text-primary mb-2">Industrial Chic</h3>
                <p className="text-muted text-sm">Raw materials, urban edge</p>
              </div>
            </div>
          </motion.div>

          {/* Project Details */}
          <motion.div
            key={currentProject}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-inter text-sm font-medium">
                  {currentProjectData.category}
                </span>
                <span className="font-inter text-sm text-muted">
                  Client: {currentProjectData.client}
                </span>
              </div>
              
              <h3 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground mb-4">
                {currentProjectData.title}
              </h3>
              
              <p className="font-inter text-lg text-muted leading-relaxed whitespace-pre-line">
                {currentProjectData.description}
              </p>
            </div>

            {/* Client Testimonial */}
            <div className="bg-amber-50 p-6 rounded-xl border-l-4 border-accent">
              <Icon name="Quote" size={24} color="var(--color-accent)" className="mb-3" />
              <p className="font-inter text-foreground italic mb-3">
                "{currentProjectData.testimonial}"
              </p>
              <p className="font-inter text-sm text-muted">
                — {currentProjectData.client}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <Button
                variant="default"
                iconName="Eye"
                iconPosition="left"
                className="bg-accent hover:bg-cta text-accent-foreground"
                onClick={() => window.location.href = '/project-transformations-gallery'}
              >
                View Full Gallery
              </Button>
              <Button
                variant="outline"
                iconName="Calendar"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent/10"
                onClick={() => window.location.href = '/consultation-booking-system'}
              >
                Book Consultation
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Project Navigation */}
        <div className="flex items-center justify-center space-x-4">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentProject(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentProject 
                  ? 'bg-accent scale-125' :'bg-muted hover:bg-accent/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;