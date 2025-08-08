import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import livingRoomVideo from '../Virtual_Showroom_Experience/Living_Video_1.mp4';
import kitchenVideo from '../Virtual_Showroom_Experience/Kitchen_Video_1.mp4';
import interiorVideo1 from '../Virtual_Showroom_Experience/Interior_Video_1.mp4';
import interiorVideo2 from '../Virtual_Showroom_Experience/Interior_Video_2.mp4';
import homeVideo from '../Virtual_Showroom_Experience/Home_Video_1.mp4';

const VirtualShowroom = () => {
  const roomsOrder = ['living', 'kitchen', 'interior', 'home'];
  const [activeRoom, setActiveRoom] = useState(roomsOrder[0]);
  const [isVirtualTourActive, setIsVirtualTourActive] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  const rooms = [
    {
      id: 'living',
      name: 'Living Room',
      description: 'Contemporary elegance meets cultural heritage',
      icon: 'Sofa',
      features: ['Custom brass lighting', 'Handwoven textiles', 'Smart home integration', 'Premium leather seating']
    },
    {
      id: 'kitchen',
      name: 'Modern Kitchen',
      description: 'Sleek and functional culinary space',
      icon: 'ChefHat',
      features: ['Italian marble surfaces', 'Professional appliances', 'Spice organization system', 'Island breakfast bar']
    },
    {
      id: 'interior',
      name: 'Interior Design',
      description: 'Inspiring spaces that tell your story',
      icon: 'Layout',
      features: ['Custom furniture design', 'Space planning', 'Lighting solutions', 'Material selection']
    },
    {
      id: 'home',
      name: 'Modern Home',
      description: 'Contemporary living at its finest',
      icon: 'Home',
      features: ['Open floor plans', 'Smart home integration', 'Energy efficient design', 'Luxury finishes']
    }
  ];

  const materials = [
    { name: 'Italian Marble', texture: 'Luxurious veining patterns', sustainability: 'Responsibly sourced' },
    { name: 'Teak Wood', texture: 'Rich grain detail', sustainability: 'FSC certified' },
    { name: 'Handwoven Silk', texture: 'Lustrous sheen', sustainability: 'Artisan partnership' },
    { name: 'Brass Accents', texture: 'Warm metallic finish', sustainability: 'Recycled content' }
  ];

  // State for managing the interior design videos
  const [currentInteriorVideo, setCurrentInteriorVideo] = useState(0);
  const interiorVideos = [interiorVideo1, interiorVideo2];

  // Handle video end to play the next video in sequence
  const handleInteriorVideoEnd = () => {
    setCurrentInteriorVideo((prev) => (prev + 1) % interiorVideos.length);
  };

  // Handle section video end to switch to next section
  const handleSectionVideoEnd = () => {
    const currentIndex = roomsOrder.indexOf(activeRoom);
    const nextIndex = (currentIndex + 1) % roomsOrder.length;
    setActiveRoom(roomsOrder[nextIndex]);
  };

  // Book Consultation button component
  const BookConsultationButton = () => (
    <div className="absolute bottom-6 left-6 z-10">
      <Button
        variant="default"
        size="lg"
        className="bg-accent hover:bg-accent/90 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
        onClick={() => {
          // Add your consultation booking logic here
          console.log('Book Consultation clicked');
        }}
      >
        <Icon name="Calendar" className="mr-2" />
        Book Consultation
      </Button>
    </div>
  );

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Virtual Showroom Experience
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            Immerse yourself in MANAGOODU's signature design elements through 
            interactive previews, material textures, and virtual tours.
          </p>
        </div>

        {/* Room Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all duration-300 ${
                activeRoom === room.id
                  ? 'bg-accent text-accent-foreground shadow-elevation'
                  : 'bg-background text-muted hover:text-accent hover:bg-accent/10 border border-border/10'
              }`}
            >
              <Icon name={room.icon} size={20} />
              <span className="font-inter font-medium">{room.name}</span>
            </button>
          ))}
        </div>

        {/* Virtual Showroom Interface */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Room Preview */}
          <div className="lg:col-span-2 space-y-8">
            {/* Main Room Display */}
            <div className="aspect-video bg-gradient-to-br from-accent/10 to-accent/20 rounded-2xl p-8 relative overflow-hidden">
              {isVirtualTourActive ? (
                /* Virtual Tour Active */
                <div className="relative h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center shadow-elevation mb-6 animate-pulse">
                      <Icon name="Play" size={36} className="text-accent" />
                    </div>
                    <h3 className="font-playfair text-2xl font-bold text-primary mb-4">
                      Virtual Tour in Progress
                    </h3>
                    <p className="font-inter text-muted mb-6">
                      Exploring {rooms.find(r => r.id === activeRoom)?.name}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setIsVirtualTourActive(false)}
                    >
                      Exit Virtual Tour
                    </Button>
                  </div>
                </div>
              ) : activeRoom === 'kitchen' ? (
                /* Kitchen Video */
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <video 
                    autoPlay 
                    muted 
                    playsInline 
                    onEnded={handleSectionVideoEnd}
                    className="w-full h-full object-cover"
                    src={kitchenVideo}
                    type="video/mp4"
                  >
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Book Consultation Button */}
                  <BookConsultationButton />
                </div>
              ) : activeRoom === 'living' ? (
                /* Living Room Video */
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <video 
                    autoPlay 
                    muted 
                    playsInline 
                    onEnded={handleSectionVideoEnd}
                    className="w-full h-full object-cover"
                    src={livingRoomVideo}
                    type="video/mp4"
                  >
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Interactive Hotspots */}
                  <div className="absolute top-6 left-6 w-4 h-4 bg-accent rounded-full animate-ping cursor-pointer"></div>
                  <div className="absolute bottom-8 right-8 w-4 h-4 bg-accent rounded-full animate-ping cursor-pointer delay-500"></div>
                  <div className="absolute top-1/3 right-6 w-4 h-4 bg-accent rounded-full animate-ping cursor-pointer delay-1000"></div>
                  
                  {/* Book Consultation Button */}
                  <BookConsultationButton />
                </div>
              ) : activeRoom === 'interior' ? (
                /* Interior Design Videos */
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <video 
                    key={currentInteriorVideo}
                    autoPlay 
                    loop={false}
                    muted 
                    playsInline 
                    onEnded={handleInteriorVideoEnd}
                    className="w-full h-full object-cover"
                  >
                    <source 
                      src={interiorVideos[currentInteriorVideo]} 
                      type="video/mp4" 
                    />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Book Consultation Button */}
                  <BookConsultationButton />
                </div>
              ) : activeRoom === 'home' ? (
                /* Modern Home Video */
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <video 
                    autoPlay 
                    muted 
                    playsInline 
                    onEnded={handleSectionVideoEnd}
                    className="w-full h-full object-cover"
                  >
                    <source 
                      src={homeVideo} 
                      type="video/mp4" 
                    />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Book Consultation Button */}
                  <BookConsultationButton />
                </div>
              ) : (
                /* Other Room Previews */
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Icon 
                    name={rooms.find(r => r.id === activeRoom)?.icon} 
                    size={64} 
                    className="text-accent/50 mb-6"
                  />
                  <h3 className="font-playfair text-3xl font-bold text-primary mb-4">
                    {rooms.find(r => r.id === activeRoom)?.name} Preview
                  </h3>
                  <p className="font-inter text-muted max-w-md mb-8">
                    {rooms.find(r => r.id === activeRoom)?.description}
                  </p>
                  <Button 
                    onClick={() => setIsVirtualTourActive(true)}
                    className="group"
                  >
                    <span>Start Virtual Tour</span>
                    <Icon 
                      name="ArrowRight" 
                      size={16} 
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </Button>
                </div>
              )}
            </div>

            {/* Room Features */}
            <div className="bg-background rounded-2xl p-6 border border-border/10">
              <h4 className="font-playfair text-lg font-semibold text-primary mb-4">
                Featured Elements
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {rooms.find(r => r.id === activeRoom)?.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                      <Icon name="Check" size={14} className="text-accent" />
                    </div>
                    <span className="font-inter text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Material Texture Previews */}
          <div className="space-y-6">
            <div className="bg-background rounded-2xl p-6 border border-border/10">
              <h4 className="font-playfair text-lg font-semibold text-primary mb-6">
                Material Textures
              </h4>
              <div className="space-y-4">
                {materials.map((material, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-accent/5 transition-colors">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/30 rounded-lg flex items-center justify-center">
                        <Icon name="Layers" size={20} className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-inter font-semibold text-primary text-sm">{material.name}</h5>
                        <p className="font-inter text-xs text-muted">{material.texture}</p>
                        <p className="font-inter text-xs text-success">{material.sustainability}</p>
                      </div>
                      <Icon name="ChevronRight" size={16} className="text-muted group-hover:text-accent transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Process Animation */}
            <div className="bg-background rounded-2xl p-6 border border-border/10">
              <h4 className="font-playfair text-lg font-semibold text-primary mb-6">
                Design Process
              </h4>
              <div className="space-y-4">
                {['Visualize', 'Customize', 'Perfect', 'Install'].map((step, index) => (
                  <div key={step} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                      <span className="font-inter font-bold text-accent text-xs">{index + 1}</span>
                    </div>
                    <span className="font-inter text-sm text-foreground">{step}</span>
                    <div className="flex-1 h-px bg-accent/20"></div>
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: `${index * 0.2}s` }}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-accent/5 rounded-2xl p-6 text-center border border-accent/10">
              <h4 className="font-playfair text-lg font-semibold text-primary mb-3">
                Experience in Person
              </h4>
              <p className="font-inter text-sm text-muted mb-4">
                Visit our physical showroom to touch, feel, and experience these materials firsthand.
              </p>
              <Button
                variant="default"
                size="sm"
                iconName="MapPin"
                iconPosition="left"
                className="bg-accent hover:bg-cta text-accent-foreground w-full"
              >
                Find Nearest Showroom
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualShowroom;