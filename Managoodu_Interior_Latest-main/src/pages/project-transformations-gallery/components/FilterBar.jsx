import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterBar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  projectCount,
  viewMode,
  onViewModeChange 
}) => {
  const roomTypeOptions = [
    { value: 'all', label: 'All Rooms' },
    { value: 'kitchen', label: 'Kitchen' },
    { value: 'living-room', label: 'Living Room' },
    { value: 'bedroom', label: 'Bedroom' },
    { value: 'balcony', label: 'Balcony' },
    { value: 'office', label: 'Office' },
    { value: 'bathroom', label: 'Bathroom' },
    { value: 'dining', label: 'Dining Room' },
    { value: 'interior', label: 'Interior' },
    { value: 'kids', label: 'Kids Room' },
    { value: 'study', label: 'Study' },
    { value: 'tv-unit', label: 'TV Unit' },
    { value: 'wardrobe', label: 'Wardrobe' }
  ];

  const styleOptions = [
    { value: 'all', label: 'All Styles' },
    { value: 'modern-minimalism', label: 'Modern Minimalism' },
    { value: 'bold-creative', label: 'Bold Creative Vision' },
    { value: 'luxury-classic', label: 'Luxury Classic' },
    { value: 'industrial-chic', label: 'Industrial Chic' },
    { value: 'scandinavian', label: 'Scandinavian' },
    { value: 'contemporary', label: 'Contemporary' }
  ];

  const hasActiveFilters = filters.roomType !== 'all' || 
                          filters.style !== 'all' || 
                          filters.budget !== 'all' ||
                          filters.search !== '';

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-2xl p-6 shadow-elevation mb-8"
    >
      {/* Search Bar */}
      <div className="relative mb-6">
        <Icon 
          name="Search" 
          size={20} 
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted"
        />
        <input
          type="text"
          placeholder="Search transformations..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300"
        />
        {filters.search && (
          <button
            onClick={() => onFilterChange('search', '')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted hover:text-foreground transition-colors duration-200"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-accent/30 rounded-xl blur opacity-70 group-hover:opacity-100 transition duration-200 animate-pulse"></div>
          <div className="relative">
            <Select
              label="Room Type"
              options={roomTypeOptions}
              value={filters.roomType}
              onChange={(value) => onFilterChange('roomType', value)}
              className="w-full relative z-10"
            />
          </div>
        </div>

        <Select
          label="Style"
          options={styleOptions}
          value={filters.style}
          onChange={(value) => onFilterChange('style', value)}
          className="w-full"
        />
      </div>

      {/* Results Summary and Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <p className="text-foreground font-medium">
            {projectCount} {projectCount === 1 ? 'transformation' : 'transformations'} found
          </p>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              iconPosition="left"
              onClick={onClearFilters}
              className="text-muted hover:text-foreground"
            >
              Clear Filters
            </Button>
          )}
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center space-x-2 bg-background rounded-lg p-1">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded-md transition-all duration-200 ${
              viewMode === 'grid' ?'bg-accent text-accent-foreground shadow-sm' :'text-muted hover:text-foreground hover:bg-muted/20'
            }`}
          >
            <Icon name="Grid3X3" size={18} />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded-md transition-all duration-200 ${
              viewMode === 'list' ?'bg-accent text-accent-foreground shadow-sm' :'text-muted hover:text-foreground hover:bg-muted/20'
            }`}
          >
            <Icon name="List" size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterBar;