import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ProjectCarousel from './components/ProjectCarousel';
import TestimonialTicker from './components/TestimonialTicker';
import InstagramFeed from './components/InstagramFeed';
import CTASection from './components/CTASection';
import ClientsSection from './components/ClientsSection';

const ImmersiveHomepage = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Cleanup
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>MANAGOODU - YOUR VISION, OUR CRAFT | Luxury Interior Design</title>
        <meta 
          name="description" 
          content="Transform your space with MANAGOODU. Award-winning luxury interior design studio. 500+ happy clients, 15+ years experience. Book your free consultation today." 
        />
        <meta name="keywords" content="interior design, luxury interiors, MANAGOODU, home renovation, modern design, custom interiors" />
        <meta property="og:title" content="MANAGOODU - YOUR VISION, OUR CRAFT" />
        <meta property="og:description" content="Award-winning luxury interior design studio transforming spaces. Discover your design aesthetic and book a free consultation." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://managoodu.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MANAGOODU - YOUR VISION, OUR CRAFT" />
        <meta name="twitter:description" content="Transform your space with award-winning luxury interior design. 500+ happy clients, free consultation available." />
        <link rel="canonical" href="https://managoodu.com" />
      </Helmet>

      <div className="min-h-screen bg-amber-50">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="relative">
          {/* Hero Section with 3D Interactive House Model */}
          <HeroSection />

          {/* Project Carousel with Parallax Scrolling */}
          <ProjectCarousel />

          {/* Client Testimonials Ticker */}
          <TestimonialTicker />

          {/* Instagram Feed Integration */}
          <InstagramFeed />

          {/* Our Clients Section */}
          <ClientsSection />

          {/* Call-to-Action Section */}
          <CTASection />
        </main>

        {/* Footer */}
        <footer className="bg-amber-50 text-gray-800 py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-5 gap-8 mb-12">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <img 
                    src="/assets/images/qaaaa.png" 
                    alt="MANAGOODU Logo" 
                    className="w-12 h-12 object-contain"
                  />
                  <div>
                    <h3 className="font-playfair text-2xl font-bold text-gray-900">MANAGOODU</h3>
                    <p className="font-inter text-sm text-gray-600">YOUR VISION, OUR CRAFT</p>
                  </div>
                </div>
                <p className="font-inter text-gray-700 leading-relaxed max-w-md">
                  Award-winning luxury interior design studio transforming spaces across India. 
                  We create bespoke environments that reflect your unique lifestyle and aspirations.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4 text-gray-900">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="/project-transformations-gallery" className="font-inter text-gray-600 hover:text-accent transition-colors">Gallery</a></li>
                  <li><a href="/interactive-design-services-hub" className="font-inter text-gray-600 hover:text-accent transition-colors">Services</a></li>
                  <li><a href="/style-discovery-experience" className="font-inter text-gray-600 hover:text-accent transition-colors">Style Quiz</a></li>
                  <li><a href="/about-design-philosophy" className="font-inter text-gray-600 hover:text-accent transition-colors">About</a></li>
                  <li><a href="/aesthetic-design-portfolio-showcase" className="font-inter text-gray-600 hover:text-accent transition-colors">Portfolio</a></li>
                  <li><a href="/comprehensive-locations-hub" className="font-inter text-gray-600 hover:text-accent transition-colors">Locations</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4 text-gray-900">Contact</h4>
                <div className="space-y-2">
                  <p className="font-inter text-gray-600">Bangalore, Karnataka</p>
                  <p className="font-inter text-gray-600">(+91) 98765 43210</p>
                  <p className="font-inter text-gray-600">hello@managoodu.com</p>
                </div>
              </div>

              {/* Follow Us */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4 text-gray-900">Follow Us</h4>
                <div className="flex space-x-3">
                  {/* Facebook */}
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-200"
                    aria-label="Follow us on Facebook"
                  >
                    <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  
                  {/* Twitter */}
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-200"
                    aria-label="Follow us on Twitter"
                  >
                    <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                  
                  {/* Instagram */}
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-200"
                    aria-label="Follow us on Instagram"
                  >
                    <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                    </svg>
                  </a>
                  
                  {/* Pinterest */}
                  <a 
                    href="#" 
                    className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors duration-200"
                    aria-label="Follow us on Pinterest"
                  >
                    <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM9.449 16.988c-1.297 0-2.448-.49-3.323-1.297C5.198 14.895 4.708 13.744 4.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-amber-200 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="font-inter text-sm text-gray-600">
                © {new Date().getFullYear()} MANAGOODU. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="font-inter text-sm text-gray-600 hover:text-accent transition-colors">Privacy Policy</a>
                <a href="#" className="font-inter text-sm text-gray-600 hover:text-accent transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ImmersiveHomepage;