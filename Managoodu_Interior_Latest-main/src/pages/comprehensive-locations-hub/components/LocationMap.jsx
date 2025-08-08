import React from 'react';
import Icon from '../../../components/AppIcon';

const LocationMap = ({ locationData, selectedState, onStateSelect }) => {
  const statePositions = {
    'Karnataka': { x: '25%', y: '65%' },
    'Kerala': { x: '15%', y: '75%' },
    'Tamil Nadu': { x: '40%', y: '75%' },
    'Telangana': { x: '45%', y: '45%' },
    'Maharashtra': { x: '35%', y: '35%' }
  };

  return (
    <div className="relative bg-surface rounded-2xl p-8 shadow-elevation-lg overflow-hidden">
      {/* Background Map Illustration */}
      <div className="relative w-full h-96 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22rgba(212,175,55,0.1)%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M20%2020c0-11.046-8.954-20-20-20v20h20zM0%2020v20h20c-11.046%200-20-8.954-20-20z%22/%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        
        {/* State Markers */}
        {locationData.map((stateData) => {
          const position = statePositions[stateData.state];
          const isSelected = selectedState === stateData.state;
          const totalProjects = stateData.cities.reduce((sum, city) => sum + city.projects, 0);
          
          return (
            <div
              key={stateData.state}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
                isSelected ? 'scale-125 z-10' : 'hover:scale-110'
              }`}
              style={{ left: position.x, top: position.y }}
              onClick={() => onStateSelect(stateData.state)}
            >
              {/* Pulse Effect */}
              <div className={`absolute inset-0 rounded-full animate-ping ${
                isSelected ? 'bg-accent/30' : 'bg-accent/20'
              }`}></div>
              
              {/* Main Marker */}
              <div className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                isSelected 
                  ? 'bg-accent text-accent-foreground shadow-glow' 
                  : 'bg-surface border-2 border-accent text-accent hover:bg-accent/10'
              }`}>
                <Icon name="MapPin" size={20} />
              </div>
              
              {/* State Info Tooltip */}
              {isSelected && (
                <div className="absolute top-14 left-1/2 transform -translate-x-1/2 bg-surface border border-border/20 rounded-lg p-3 shadow-elevation min-w-max">
                  <h4 className="font-inter font-semibold text-primary text-sm">{stateData.state}</h4>
                  <p className="text-xs text-muted">{stateData.cities.length} cities • {totalProjects} projects</p>
                </div>
              )}
            </div>
          );
        })}
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-sm rounded-lg p-4 border border-border/20">
          <h4 className="font-inter font-semibold text-primary text-sm mb-3">Our Presence</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-xs text-muted">Active Locations</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={12} className="text-accent" />
              <span className="text-xs text-muted">Design Teams</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* State Statistics */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
        {locationData.map((stateData) => {
          const totalProjects = stateData.cities.reduce((sum, city) => sum + city.projects, 0);
          const totalTeam = stateData.cities.reduce((sum, city) => sum + city.teamSize, 0);
          
          return (
            <div 
              key={stateData.state}
              className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                selectedState === stateData.state
                  ? 'bg-accent/10 border-accent/20 text-accent' : 'bg-surface border-border/10 hover:bg-accent/5'
              }`}
              onClick={() => onStateSelect(stateData.state)}
            >
              <h4 className="font-inter font-semibold text-sm">{stateData.state}</h4>
              <div className="mt-2 text-xs text-muted">
                <div>{stateData.cities.length} cities</div>
                <div>{totalProjects} projects</div>
                <div>{totalTeam} specialists</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LocationMap;