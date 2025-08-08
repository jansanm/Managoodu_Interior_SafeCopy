import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StateSection = ({ stateData, index, isSelected, onSelect }) => {
  const { state, cities } = stateData;
  
  const stateColors = {
    'Karnataka': 'from-orange-100 to-red-100',
    'Kerala': 'from-green-100 to-emerald-100', 
    'Tamil Nadu': 'from-blue-100 to-indigo-100',
    'Telangana': 'from-purple-100 to-pink-100',
    'Maharashtra': 'from-yellow-100 to-orange-100'
  };

  return (
    <div className={`relative p-8 rounded-2xl bg-gradient-to-br ${stateColors[state]} border border-border/10 transition-all duration-500 ${isSelected ? 'shadow-elevation-lg scale-105' : 'hover:shadow-elevation'}`}>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* State Info */}
        <div>
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
              <Icon name="MapPin" size={28} className="text-accent" />
            </div>
            <div>
              <h3 className="font-playfair text-3xl font-bold text-primary">{state}</h3>
              <p className="font-inter text-muted">{cities.length} Cities | {cities.reduce((sum, city) => sum + city.projects, 0)} Projects</p>
            </div>
          </div>
          
          <p className="font-inter text-foreground mb-6 leading-relaxed">
            Our {state} team combines local cultural insights with MANAGOODU's signature luxury approach, 
            creating spaces that honor regional aesthetics while embracing contemporary sophistication.
          </p>
          
          <Button
            variant="outline"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={onSelect}
            className="border-accent text-accent hover:bg-accent/10"
          >
            Explore {state} Locations
          </Button>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 gap-4">
          {cities.map((city) => (
            <div 
              key={city.name} 
              className="bg-surface/80 backdrop-blur-sm p-6 rounded-xl border border-border/10 hover:shadow-elevation transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-inter font-semibold text-primary group-hover:text-accent transition-colors">
                  {city.name}
                </h4>
                <Icon name="ChevronRight" size={16} className="text-muted group-hover:text-accent transition-colors" />
              </div>
              
              <div className="space-y-2 text-sm text-muted">
                <div className="flex items-center space-x-2">
                  <Icon name="Home" size={14} />
                  <span>{city.projects} Projects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={14} />
                  <span>{city.teamSize} Specialists</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-accent/5 rounded-lg">
                <p className="text-xs font-medium text-accent">{city.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Element */}
      <div className="absolute top-4 right-4 w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
        <span className="font-playfair font-bold text-accent text-sm">{index + 1}</span>
      </div>
    </div>
  );
};

export default StateSection;