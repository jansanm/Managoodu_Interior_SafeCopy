import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';

import StateSection from './components/StateSection';
import LocationMap from './components/LocationMap';
import ConsultationBooking from './components/ConsultationBooking';

const ComprehensiveLocationsHub = () => {
  const [selectedState, setSelectedState] = useState(null);

  const locationData = [
    {
      state: 'Karnataka',
      cities: [
        { name: 'Bangalore', projects: 45, teamSize: 12, speciality: 'Modern Tech Homes' },
        { name: 'Mangalore', projects: 23, teamSize: 6, speciality: 'Coastal Contemporary' },
        { name: 'Mysore', projects: 18, teamSize: 5, speciality: 'Heritage Fusion' }
      ]
    },
    {
      state: 'Kerala',
      cities: [
        { name: 'Ernakulam', projects: 38, teamSize: 10, speciality: 'Backwater Elegance' },
        { name: 'Calicut', projects: 28, teamSize: 8, speciality: 'Spice Coast Luxury' },
        { name: 'Thrissur', projects: 22, teamSize: 6, speciality: 'Cultural Heritage' },
        { name: 'Kollam', projects: 19, teamSize: 5, speciality: 'Cashew Coast Charm' },
        { name: 'Trivandrum', projects: 32, teamSize: 9, speciality: 'Capital Sophistication' },
        { name: 'Kannur', projects: 16, teamSize: 4, speciality: 'Handloom Harmony' },
        { name: 'Kottayam', projects: 14, teamSize: 4, speciality: 'Plantation Prestige' }
      ]
    },
    {
      state: 'Tamil Nadu',
      cities: [
        { name: 'Chennai', projects: 52, teamSize: 15, speciality: 'Metro Magnificence' },
        { name: 'Coimbatore', projects: 29, teamSize: 8, speciality: 'Textile Town Taste' },
        { name: 'Nagercoil', projects: 17, teamSize: 5, speciality: 'Temple Town Elegance' },
        { name: 'Madurai', projects: 25, teamSize: 7, speciality: 'Temple City Grace' }
      ]
    },
    {
      state: 'Telangana',
      cities: [
        { name: 'Hyderabad', projects: 48, teamSize: 13, speciality: 'Nizami Luxury' }
      ]
    },
    {
      state: 'Maharashtra',
      cities: [
        { name: 'Pune', projects: 41, teamSize: 11, speciality: 'Cultural Capital' },
        { name: 'Navi Mumbai', projects: 35, teamSize: 10, speciality: 'Planned City Perfection' },
        { name: 'Mumbai', projects: 67, teamSize: 18, speciality: 'Maximum City Maximalism' }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>MANAGOODU Locations | Your Vision, Our Craft Across South India</title>
        <meta 
          name="description" 
          content="Discover MANAGOODU's presence across Karnataka, Kerala, Tamil Nadu, Telangana, and Maharashtra. Find your local luxury interior design specialists and book consultations." 
        />
        <meta name="keywords" content="MANAGOODU locations, interior design South India, luxury interiors Karnataka Kerala Tamil Nadu" />
        <meta property="og:title" content="MANAGOODU Locations - Your Vision, Our Craft" />
        <meta property="og:description" content="Find MANAGOODU luxury interior design services across South India. Local expertise, global standards." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-accent/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-6">
                <img 
                  src="/assets/images/qaaaa.png" 
                  alt="MANAGOODU Logo" 
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h1 className="font-playfair text-5xl lg:text-6xl font-bold text-primary mb-6">
                Our Presence Across
                <span className="text-accent block">South India</span>
              </h1>
              <p className="font-inter text-xl text-muted max-w-3xl mx-auto mb-8">
                From the tech corridors of Bangalore to the backwaters of Kerala, 
                MANAGOODU brings your vision to life with local expertise and global craftsmanship.
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-muted">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} className="text-accent" />
                  <span>23 Cities</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-accent" />
                  <span>150+ Design Specialists</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={16} className="text-accent" />
                  <span>500+ Projects Completed</span>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <LocationMap 
              locationData={locationData} 
              selectedState={selectedState}
              onStateSelect={setSelectedState}
            />
          </div>
        </section>

        {/* States Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl font-bold text-primary mb-6">
                Crafting Dreams State by State
              </h2>
              <p className="font-inter text-lg text-muted max-w-2xl mx-auto">
                Each region brings its unique cultural influences and design preferences. 
                We celebrate this diversity while maintaining our signature luxury standards.
              </p>
            </div>

            <div className="space-y-16">
              {locationData.map((stateData, index) => (
                <StateSection 
                  key={stateData.state}
                  stateData={stateData}
                  index={index}
                  isSelected={selectedState === stateData.state}
                  onSelect={() => setSelectedState(stateData.state)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Find Your Designer Section */}
        <section className="py-16 bg-accent/5">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-playfair text-4xl font-bold text-primary mb-6">
              Find Your Local Designer
            </h2>
            <p className="font-inter text-lg text-muted mb-8">
              Connect with MANAGOODU specialists in your area for personalized 
              consultations and locally-inspired design solutions.
            </p>
            <ConsultationBooking />
          </div>
        </section>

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
                  Award-winning luxury interior design studio transforming spaces across South India. 
                  We create bespoke environments that reflect your unique lifestyle and cultural heritage.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="/project-transformations-gallery" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Gallery</a></li>
                  <li><a href="/interactive-design-services-hub" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Services</a></li>
                  <li><a href="/style-discovery-experience" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">Style Quiz</a></li>
                  <li><a href="/about-design-philosophy" className="font-inter text-primary-foreground/70 hover:text-accent transition-colors">About</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-playfair text-lg font-semibold mb-4">Contact</h4>
                <div className="space-y-2">
                  <p className="font-inter text-primary-foreground/70">South India</p>
                  <p className="font-inter text-primary-foreground/70">(555) MANAGOODU</p>
                  <p className="font-inter text-primary-foreground/70">hello@managoodu.com</p>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="font-inter text-sm text-primary-foreground/60">
                © {new Date().getFullYear()} MANAGOODU. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="font-inter text-sm text-primary-foreground/60 hover:text-accent transition-colors">Privacy Policy</a>
                <a href="#" className="font-inter text-sm text-primary-foreground/60 hover:text-accent transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ComprehensiveLocationsHub;