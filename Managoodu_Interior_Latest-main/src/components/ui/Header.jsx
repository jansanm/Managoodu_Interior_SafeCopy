import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { path: '/immersive-homepage', label: 'Home', icon: 'Home' },
    { path: '/project-transformations-gallery', label: 'Gallery', icon: 'Image' },
    { path: '/interactive-design-services-hub', label: 'Services', icon: 'Layers' },
    { path: '/style-discovery-experience', label: 'Style Quiz', icon: 'Palette' },
    { path: '/about-design-philosophy', label: 'About', icon: 'Users' },
    { path: '/managoodu-brand-experience-center', label: 'Brand Story', icon: 'Award' },
  ];

  const locationsByState = [
    {
      state: 'Karnataka',
      cities: ['Bangalore', 'Mangalore', 'Mysore']
    },
    {
      state: 'Kerala', 
      cities: ['Ernakulam', 'Calicut', 'Thrissur', 'Kollam', 'Trivandrum', 'Kannur', 'Kottayam']
    },
    {
      state: 'Tamil Nadu',
      cities: ['Chennai', 'Coimbatore', 'Nagercoil', 'Madurai']
    },
    {
      state: 'Telangana',
      cities: ['Hyderabad']
    },
    {
      state: 'Maharashtra',
      cities: ['Pune', 'Navi Mumbai', 'Mumbai']
    }
  ];

  const isActivePath = (path) => location.pathname === path;

  const Logo = () => (
    <Link to="/immersive-homepage" className="flex items-center space-x-4 group">
      <div className="relative">
        <div className="w-14 h-14 flex items-center justify-center transition-all duration-300 group-hover:scale-105">
          <img 
            src="/assets/images/qaaaa.png" 
            alt="MANAGOODU Logo" 
            className="w-12 h-12 object-contain"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-playfair text-2xl font-bold text-primary tracking-tight leading-none">
          MANAGOODU
        </span>
        <span className="font-inter text-xs text-muted uppercase tracking-widest font-medium">
          YOUR VISION, OUR CRAFT
        </span>
      </div>
    </Link>
  );

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-amber-50/95 border-b border-accent/10 rounded-b-xl shadow-md transition-all duration-300`}
      style={{maxWidth: '100vw'}}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center h-20">
        {/* Logo and Brand (horizontal layout, properly aligned) */}
        <div className="flex items-center space-x-4 min-w-[220px] mr-8">
          <div className="w-16 h-16 flex items-center justify-center">
            <img 
              src="/assets/images/qaaaa.png" 
              alt="MANAGOODU Logo" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-playfair text-2xl font-bold text-primary leading-tight">MANAGOODU</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-2 flex-1 justify-center">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative flex items-center px-5 py-2 rounded-xl transition-all duration-200 font-semibold text-base pro-nav-effect ${
                isActivePath(item.path)
                  ? 'active bg-gradient-to-r from-accent/10 to-cta/10 text-accent shadow' 
                  : 'text-foreground hover:text-accent hover:bg-accent/5'
              }`}
            >
              <span className="font-['Times_New_Roman'] font-semibold text-base tracking-wide whitespace-nowrap">{item.label}</span>
              {isActivePath(item.path) && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></div>
              )}
            </Link>
          ))}
          {/* Locations Dropdown */}
          <div className="relative">
            <button
              onMouseEnter={() => setIsLocationsOpen(true)}
              onMouseLeave={() => setIsLocationsOpen(false)}
              className="group relative flex items-center px-5 py-2 rounded-xl transition-all duration-200 text-foreground hover:text-accent hover:bg-accent/5 font-semibold text-base"
            >
              <span className="font-['Times_New_Roman'] font-semibold text-base tracking-wide whitespace-nowrap">Locations</span>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`transition-transform duration-200 text-muted group-hover:text-accent ${
                  isLocationsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isLocationsOpen && (
              <div 
                className="absolute top-full left-0 mt-3 w-80 bg-amber-50 border border-accent/20 rounded-2xl shadow-2xl backdrop-blur-xl"
                onMouseEnter={() => setIsLocationsOpen(true)}
                onMouseLeave={() => setIsLocationsOpen(false)}
              >
                <div className="p-6">
                  <Link 
                    to="/comprehensive-locations-hub"
                    className="block mb-6 p-4 bg-gradient-to-r from-accent/5 to-cta/5 rounded-xl hover:from-accent/10 hover:to-cta/10 transition-all duration-300 border border-accent/10"
                  >
                    <h3 className="font-playfair font-bold text-accent mb-2">View All Locations</h3>
                    <p className="text-sm text-muted font-medium">Explore our presence across South India</p>
                  </Link>
                  <div className="grid grid-cols-2 gap-6">
                    {locationsByState.map((location) => (
                      <div key={location.state} className="space-y-3">
                        <h4 className="font-inter font-bold text-sm text-accent uppercase tracking-wider">{location.state}</h4>
                        <ul className="space-y-2">
                          {location.cities.slice(0, 3).map((city) => (
                            <li key={city}>
                              <button className="text-sm text-muted hover:text-accent transition-colors duration-200 font-medium">
                                {city}
                              </button>
                            </li>
                          ))}
                          {location.cities.length > 3 && (
                            <li className="text-xs text-muted font-medium">+{location.cities.length - 3} more</li>
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3 ml-8">
          <Button
            variant="outline"
            size="sm"
            iconName="Phone"
            iconPosition="left"
            className="border-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50 font-semibold px-5 py-2 rounded-xl transition-all duration-200 hover:shadow"
          >
            Call Us
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Calendar"
            iconPosition="left"
            className="bg-gradient-to-r from-accent to-cta hover:from-cta hover:to-accent text-white font-bold px-7 py-2 rounded-xl shadow transition-all duration-200 transform hover:scale-105"
            onClick={() => window.location.href = '/consultation-booking-system'}
          >
            Book Consultation
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-3 rounded-xl text-foreground hover:bg-accent/10 transition-all duration-200 hover:shadow"
          aria-label="Toggle menu"
        >
          <Icon name={isMenuOpen ? 'X' : 'Menu'} size={28} />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-amber-50/95 border-b border-accent/20 shadow-2xl rounded-b-xl">
          <nav className="px-6 py-8 space-y-4">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center px-6 py-4 rounded-xl transition-all duration-200 font-semibold text-lg ${
                  isActivePath(item.path)
                    ? 'bg-gradient-to-r from-accent/10 to-cta/10 text-accent shadow' 
                    : 'text-foreground hover:text-accent hover:bg-accent/5'
                }`}
              >
                <span className="font-inter font-semibold text-lg">{item.label}</span>
              </Link>
            ))}
            {/* Mobile Locations */}
            <Link
              to="/comprehensive-locations-hub"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center px-6 py-4 rounded-xl transition-all duration-200 text-foreground hover:text-accent hover:bg-accent/5 font-semibold text-lg"
            >
              <span className="font-inter font-semibold text-lg">Locations</span>
            </Link>
            <div className="pt-6 border-t border-accent/20 space-y-4">
              <Button
                variant="outline"
                size="sm"
                iconName="Phone"
                iconPosition="left"
                fullWidth
                className="border-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50 font-semibold px-6 py-4 rounded-xl transition-all duration-200"
              >
                Call Us
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Calendar"
                iconPosition="left"
                fullWidth
                className="bg-gradient-to-r from-accent to-cta hover:from-cta hover:to-accent text-white font-bold px-8 py-4 rounded-xl shadow transition-all duration-200"
                onClick={() => {
                  setIsMenuOpen(false);
                  window.location.href = '/consultation-booking-system';
                }}
              >
                Book Consultation
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;