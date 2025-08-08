import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BrandHero from './components/BrandHero';
import CraftExcellence from './components/CraftExcellence';
import VisionToReality from './components/VisionToReality';
import AwardsGallery from './components/AwardsGallery';
import DesignPhilosophy from './components/DesignPhilosophy';
import ClientTransformations from './components/ClientTransformations';
import VirtualShowroom from './components/VirtualShowroom';

const ManagooduBrandExperienceCenter = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Helmet>
        <title>MANAGOODU Brand Experience | Your Vision, Our Craft - Luxury Interior Design</title>
        <meta 
          name="description" 
          content="Discover MANAGOODU's brand story, design philosophy, and commitment to transforming visions into crafted realities. Experience luxury interior design excellence." 
        />
        <meta name="keywords" content="MANAGOODU brand story, luxury interior design philosophy, craft excellence, vision to reality" />
        <meta property="og:title" content="MANAGOODU Brand Experience - Your Vision, Our Craft" />
        <meta property="og:description" content="Immerse yourself in MANAGOODU's world of luxury interior design. Discover our philosophy, process, and commitment to craft excellence." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Brand Hero with Logo Animation */}
        <BrandHero scrollY={scrollY} />

        {/* Craft Excellence Showcase */}
        <CraftExcellence />

        {/* Vision to Reality Timeline */}
        <VisionToReality />

        {/* Awards and Recognition Gallery */}
        <AwardsGallery />

        {/* Design Philosophy Deep Dive */}
        <DesignPhilosophy />

        {/* Client Lifestyle Transformations */}
        <ClientTransformations />

        {/* Virtual Showroom Tour */}
        <VirtualShowroom />

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <img 
                    src="/assets/images/qaaaa.png" 
                    alt="MANAGOODU Logo" 
                    className="w-12 h-12 object-contain"
                  />
                  <div>
                    <h3 className="font-playfair text-2xl font-bold">MANAGOODU</h3>
                    <p className="font-inter text-sm text-primary-foreground/70">YOUR VISION, OUR CRAFT</p>
                  </div>
                </div>
                <p className="font-inter text-primary-foreground/80 leading-relaxed max-w-md">
                  We don't just design spaces; we craft experiences that elevate everyday living. 
                  Every project is a testament to our commitment to transforming your vision into reality.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4">Explore</h4>
                <ul className="space-y-2">
                  <li><a href="/project-transformations-gallery" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Gallery</a></li>
                  <li><a href="/interactive-design-services-hub" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Services</a></li>
                  <li><a href="/comprehensive-locations-hub" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Locations</a></li>
                  <li><a href="/about-design-philosophy" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Philosophy</a></li>
                </ul>
              </div>

              {/* Experience */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4">Experience</h4>
                <div className="space-y-2">
                  <p className="font-inter text-primary-foreground/70">Luxury Redefined</p>
                  <p className="font-inter text-primary-foreground/70">Craftsmanship Excellence</p>
                  <p className="font-inter text-primary-foreground/70">Vision Realized</p>
                  <p className="font-inter text-primary-foreground/70">Dreams Crafted</p>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="font-inter text-sm text-primary-foreground/60">
                © {new Date().getFullYear()} MANAGOODU. Crafting Excellence Since Day One.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="font-inter text-sm text-primary-foreground/60 hover:text-accent transition-colors">Brand Guidelines</a>
                <a href="#" className="font-inter text-sm text-primary-foreground/60 hover:text-accent transition-colors">Press Kit</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ManagooduBrandExperienceCenter;