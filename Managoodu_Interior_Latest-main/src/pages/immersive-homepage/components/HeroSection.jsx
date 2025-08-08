import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [activeRoom, setActiveRoom] = useState('living');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const roomTypes = [
    { id: 'living', name: 'Living Room', icon: 'Sofa', color: '#d4af37' },
    { id: 'kitchen', name: 'Kitchen', icon: 'ChefHat', color: '#87a96b' },
    { id: 'bedroom', name: 'Bedroom', icon: 'Bed', color: '#c9a961' },
    { id: 'office', name: 'Office', icon: 'Briefcase', color: '#e6b17a' }
  ];

  const roomModels = {
    living: {
      background: 'linear-gradient(135deg, #f5f5f0 0%, #e8e0d0 100%)',
      accent: '#d4af37',
      description: 'Sophisticated living spaces that blend comfort with elegance'
    },
    kitchen: {
      background: 'linear-gradient(135deg, #e8e0d0 0%, #f5f5f0 100%)',
      accent: '#87a96b',
      description: 'Culinary sanctuaries designed for both function and beauty'
    },
    bedroom: {
      background: 'linear-gradient(135deg, #f5f5f0 0%, #e6d8c8 100%)',
      accent: '#c9a961',
      description: 'Personal retreats crafted for rest and rejuvenation'
    },
    office: {
      background: 'linear-gradient(135deg, #e6d8c8 0%, #f5f5f0 100%)',
      accent: '#e6b17a',
      description: 'Productive environments that inspire creativity and focus'
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-amber-50" style={{
      backgroundImage: 'url(/assets/images/a9.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
             {/* 3D House Model Container */}
       <div className="absolute inset-0 flex items-center justify-center">
         <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ 
             opacity: isLoaded ? 1 : 0, 
             scale: isLoaded ? 1 : 0.8
           }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="w-96 h-96 lg:w-[500px] lg:h-[500px] rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden backdrop-blur-sm bg-white/10"
         >


          {/* Glassmorphism Overlay */}
          <div className="absolute inset-0 glassmorphism rounded-3xl opacity-20" />
        </motion.div>
      </div>

      {/* Room Navigation */}
      <div className="absolute top-1/2 left-8 transform -translate-y-1/2 z-20 hidden lg:block">
        <div className="space-y-4">
          {roomTypes.map((room) => (
            <motion.button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              onHoverStart={() => setActiveRoom(room.id)}
              whileHover={{ scale: 1.1, x: 10 }}
              whileTap={{ scale: 0.95 }}
              className={`group flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 ${
                activeRoom === room.id 
                  ? 'bg-gray-800 shadow-elevation' 
                  : 'hover:bg-gray-100'
              }`}
            >
              <div 
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  activeRoom === room.id ? 'shadow-lg' : 'group-hover:shadow-md'
                }`}
                style={{ 
                  backgroundColor: activeRoom === room.id ? room.color : `${room.color}20`,
                  transform: activeRoom === room.id ? 'scale(1.1)' : 'scale(1)'
                }}
              >
                <Icon 
                  name={room.icon} 
                  size={24} 
                  color={activeRoom === room.id ? '#ffffff' : room.color}
                  strokeWidth={2}
                />
              </div>
              <span 
                className={`font-inter font-medium transition-colors duration-300 ${
                  activeRoom === room.id ? 'text-white' : 'text-gray-700'
                }`}
              >
                {room.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 lg:px-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <h1 className="font-serif text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'Times New Roman, serif' }}>
            Your Space,{' '}
            <span 
              className="relative inline-block transition-colors duration-500"
              style={{ color: roomModels[activeRoom].accent }}
            >
              Elevated
              <motion.div
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                style={{ backgroundColor: roomModels[activeRoom].accent }}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
            </span>
          </h1>
          
                      <motion.p
              key={activeRoom}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-xl lg:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: 'Times New Roman, serif' }}
            >
              {roomModels[activeRoom].description}
            </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Button
            variant="default"
            size="lg"
            iconName="Compass"
            iconPosition="left"
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 shadow-lg px-8 py-4 font-semibold"
            onClick={() => window.location.href = '/style-discovery-experience'}
          >
            Start Your Design Journey
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            iconName="Eye"
            iconPosition="left"
            className="border-white/30 text-white hover:bg-white/10 px-8 py-4 font-semibold"
            onClick={() => window.location.href = '/project-transformations-gallery'}
          >
            Explore Transformations
          </Button>
        </motion.div>

        
      </div>

      {/* Mobile Room Selector */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 lg:hidden">
        <div className="flex items-center space-x-3 glassmorphism rounded-full px-6 py-3">
          {roomTypes.map((room) => (
            <motion.button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              whileTap={{ scale: 0.9 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeRoom === room.id ? 'shadow-lg' : ''
              }`}
              style={{ 
                backgroundColor: activeRoom === room.id ? room.color : `${room.color}20`
              }}
            >
              <Icon 
                name={room.icon} 
                size={20} 
                color={activeRoom === room.id ? '#ffffff' : room.color}
                strokeWidth={2}
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <motion.button
          onClick={() => {
            const nextSection = document.querySelector('#project-carousel');
            if (nextSection) {
              nextSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="group cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center space-y-3"
          >
            {/* Fixed Position Rotating Text */}
            <div className="relative w-72 h-36 overflow-visible">
              <svg width="288" height="144" viewBox="0 0 288 144" style={{ overflow: 'visible' }}>
                <defs>
                  <path id="scrollHalfRingPath" d="M 36 108 A 90 90 0 0 1 252 108" fill="none" stroke="transparent"/>
                </defs>
                <motion.text className="text-xs font-bold">
                  <textPath href="#scrollHalfRingPath" style={{ fill: '#FFFFFF', fontSize: '12px', fontWeight: 'bold', letterSpacing: '2px' }}>
                    <motion.animate
                      attributeName="startOffset"
                      values="0%; 100%"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                    SCROLL DOWN • SCROLL DOWN • SCROLL DOWN • SCROLL DOWN
                  </textPath>
                </motion.text>
              </svg>
            </div>
            

            

          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;