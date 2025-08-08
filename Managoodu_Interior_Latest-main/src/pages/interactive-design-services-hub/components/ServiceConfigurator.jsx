import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import QuoteModal from '../../project-transformations-gallery/components/QuoteModal';

const ServiceConfigurator = ({ service, onClose }) => {
  const [activeTab, setActiveTab] = useState('layout');
  const [configuration, setConfiguration] = useState({
    layout: '',
    style: '',
    budget: '',
    timeline: '',
    features: []
  });
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const configuratorData = {
    'kitchen-renovation': {
      tabs: [
        { id: 'layout', label: 'Layout', icon: 'Grid3X3' },
      ],
      options: {
        layout: [
          { value: 'island', label: 'Island Kitchen', image: '/assets/K-Island.jpg' },
          { value: 'g-kitchen', label: 'G-Shaped Kitchen', image: '/assets/G_Kitchen.jpg' },
          { value: 'l-shaped', label: 'L-Shaped Kitchen', image: '/assets/L-Shape.jpg' },
          { value: 'u-shaped', label: 'U-Shaped Kitchen', image: '/assets/U-Shape.jpg' },
          { value: 'k5', label: 'Contemporary Kitchen', image: '/assets/K_5.jpg' },
          { value: 'k6', label: 'Classic Kitchen', image: '/assets/K_6.jpg' },
          { value: 'k7', label: 'Minimalist Kitchen', image: '/assets/K_7.jpg' },
          { value: 'k8', label: 'Luxury Kitchen', image: '/assets/K_8.jpg' },
        ],
      }
    },
    // For all other specialized services, use the same config as kitchen-renovation
    'specialized-generic': {
      tabs: [
        { id: 'layout', label: 'Layout', icon: 'Grid3X3' },
      ],
      options: {
        layout: [
          { value: 'island', label: 'Island Kitchen', image: '/assets/K-Island.jpg' },
          { value: 'g-kitchen', label: 'G-Shaped Kitchen', image: '/assets/G_Kitchen.jpg' },
          { value: 'l-shaped', label: 'L-Shaped Kitchen', image: '/assets/L-Shape.jpg' },
          { value: 'u-shaped', label: 'U-Shaped Kitchen', image: '/assets/U-Shape.jpg' },
          { value: 'k5', label: 'Contemporary Kitchen', image: '/assets/K_5.jpg' },
          { value: 'k6', label: 'Classic Kitchen', image: '/assets/K_6.jpg' },
          { value: 'k7', label: 'Minimalist Kitchen', image: '/assets/K_7.jpg' },
          { value: 'k8', label: 'Luxury Kitchen', image: '/assets/K_8.jpg' },
        ],
      }
    },
    'smart-lighting': {
      tabs: [
        { id: 'layout', label: 'Layout', icon: 'Grid3X3' },
      ],
      options: {
        layout: [
          { value: 'b1', label: 'Spa Retreat Bathroom', image: '/assets/B_1.jpg' },
          { value: 'b2', label: 'Minimalist Bathroom', image: '/assets/B_2.jpg' },
          { value: 'b3', label: 'Family Comfort Bathroom', image: '/assets/B_3.jpg' },
          { value: 'b4', label: 'Luxury Ensuite Bathroom', image: '/assets/B_4.jpg' },
          { value: 'b5', label: 'Compact Urban Bathroom', image: '/assets/B_5.jpg' },
          { value: 'b6', label: 'Nature Inspired Bathroom', image: '/assets/B_6.jpg' },
          { value: 'b7', label: 'Contemporary Guest Bathroom', image: '/assets/B_7.jpg' },
          { value: 'b8', label: 'Elegant Master Bathroom', image: '/assets/B_8.jpg' },
        ],
      }
    },
    'modular-bedroom': {
      tabs: [
        { id: 'layout', label: 'Layout', icon: 'Grid3X3' },
      ],
      options: {
        layout: [
          { value: 'be1', label: 'Master Bedroom Retreat', image: '/assets/BE_1.jpg' },
          { value: 'be2', label: 'Minimalist Bedroom', image: '/assets/BE_2.jpg' },
          { value: 'be3', label: 'Kids Fantasy Bedroom', image: '/assets/BE_3.jpg' },
          { value: 'be4', label: 'Guest Comfort Bedroom', image: '/assets/BE_4.jpg' },
          { value: 'be5', label: 'Luxury Suite Bedroom', image: '/assets/BE_5.jpg' },
          { value: 'be6', label: 'Urban Chic Bedroom', image: '/assets/BE_6.jpg' },
          { value: 'be7', label: 'Classic Family Bedroom', image: '/assets/BE_7.jpg' },
          { value: 'be8', label: 'Elegant Teen Bedroom', image: '/assets/BE_8.jpg' },
        ],
      }
    },
    'modern-home': {
      tabs: [
        { id: 'layout', label: 'Layout', icon: 'Grid3X3' },
      ],
      options: {
        layout: [
          { value: 'h1', label: 'Grand Foyer Home', image: '/assets/H_1.jpg' },
          { value: 'h2', label: 'Open Living Home', image: '/assets/H_2.jpg' },
          { value: 'h3', label: 'Contemporary Villa', image: '/assets/H_3.jpg' },
          { value: 'h4', label: 'Urban Loft Home', image: '/assets/H_4.jpg' },
          { value: 'h5', label: 'Luxury Estate Home', image: '/assets/H_5.jpg' },
          { value: 'h6', label: 'Minimalist Retreat', image: '/assets/H_6.jpg' },
          { value: 'h7', label: 'Family Haven', image: '/assets/H_7.jpg' },
          { value: 'h8', label: 'Elegant Mansion', image: '/assets/H_8.jpg' },
        ],
      }
    },
    'luxury-office': {
      tabs: [
        { id: 'layout', label: 'Layout', icon: 'Grid3X3' },
      ],
      options: {
        layout: [
          { value: 'o1', label: 'Executive Suite', image: '/assets/O_1.jpg' },
          { value: 'o2', label: 'Collaborative Workspace', image: '/assets/O_2.jpg' },
          { value: 'o3', label: 'Private Office', image: '/assets/O_3.jpg' },
          { value: 'o4', label: 'Open Plan Office', image: '/assets/O_4.jpg' },
          { value: 'o5', label: 'Creative Studio', image: '/assets/O_5.jpg' },
          { value: 'o6', label: 'Boardroom', image: '/assets/O_6.jpg' },
          { value: 'o7', label: 'Hot Desk Area', image: '/assets/O_7.jpg' },
          { value: 'o8', label: 'Reception Lounge', image: '/assets/O_8.jpg' },
        ],
      }
    }
  };

  // Helper to check if service is Specialized Design Service
  const isSpecialized = service.category === 'Specialized';

  // Use modern-home config for modern-home, smart-lighting config for smart-lighting, luxury-office config for luxury-office, modular-bedroom config for modular-bedroom, specialized config for specialized, else default
  const currentConfig = service.id === 'modern-home'
    ? configuratorData['modern-home']
    : service.id === 'smart-lighting'
      ? configuratorData['smart-lighting']
      : service.id === 'luxury-office'
        ? configuratorData['luxury-office']
        : service.id === 'modular-bedroom'
          ? configuratorData['modular-bedroom']
          : isSpecialized && service.id !== 'kitchen-renovation'
            ? configuratorData['specialized-generic']
            : configuratorData[service.id] || configuratorData['kitchen-renovation'];

  const handleConfigChange = (key, value) => {
    setConfiguration(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const generateQuote = () => {
    // Mock quote generation
    alert('Quote generated! A design consultant will contact you within 24 hours.');
    onClose();
  };

  // Add dummy project for quote modal
  const kitchenProject = { title: 'Kitchen Renovation Lab', location: 'N/A' };

  return (
    <div className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent to-cta p-6 text-accent-foreground">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-playfair text-2xl font-bold mb-2">
                {service.title} Configurator
              </h2>
              <p className="text-accent-foreground/80">
                Customize your design preferences and get an instant quote
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              iconName="X"
              onClick={onClose}
              className="text-accent-foreground hover:bg-accent-foreground/10"
            />
          </div>
        </div>

        <div className="flex h-[600px]">
          {/* Sidebar */}
          <div className="w-64 bg-secondary border-r border-border p-6">
            <div className="space-y-2">
              {currentConfig.tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground hover:bg-accent/10'
                  }`}
                >
                  <Icon name={tab.icon} size={20} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
            {/* Progress bar removed for kitchen-renovation */}
            {service.id !== 'kitchen-renovation' && (
              <div className="mt-8 p-4 bg-accent/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Progress</span>
                  <span className="text-sm text-accent">75%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="mb-6">
              <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                {currentConfig.tabs.find(tab => tab.id === activeTab)?.label} Options
              </h3>
              <p className="text-muted">
                Select your preferred options for this category
              </p>
            </div>

            {/* Configuration Options */}
            <div className="space-y-6">
              {activeTab === 'layout' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    {currentConfig.options.layout?.map((option) => (
                      <div
                        key={option.value}
                        onClick={() => handleConfigChange('layout', option.value)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                          configuration.layout === option.value
                            ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                        }`}
                      >
                        <div className="aspect-video bg-secondary rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                          <img src={option.image} alt={option.label} className="object-cover w-full h-full" />
                        </div>
                        <h4 className="font-medium text-foreground text-center">{option.label}</h4>
                      </div>
                    ))}
                  </div>
                  {/* Get Quote Button for modern-home, smart-lighting, luxury-office, modular-bedroom, and specialized services */}
                  {(isSpecialized || service.id === 'modern-home' || service.id === 'smart-lighting' || service.id === 'luxury-office' || service.id === 'modular-bedroom') && (
                    <div className="mt-8 flex justify-center">
                      <Button
                        variant="default"
                        size="lg"
                        iconName="MessageSquare"
                        iconPosition="left"
                        className="bg-accent hover:bg-cta text-accent-foreground"
                        onClick={() => setIsQuoteModalOpen(true)}
                      >
                        Get Quote
                      </Button>
                    </div>
                  )}
                  {/* Quote Modal */}
                  {(isSpecialized || service.id === 'modern-home' || service.id === 'smart-lighting' || service.id === 'luxury-office' || service.id === 'modular-bedroom') && (
                    <QuoteModal
                      isOpen={isQuoteModalOpen}
                      onClose={() => setIsQuoteModalOpen(false)}
                      project={{ title: service.title, location: 'N/A' }}
                    />
                  )}
                </>
              )}
              {/* Remove materials, appliances, lighting, budget, timeline, and footer for modern-home, smart-lighting, luxury-office, modular-bedroom, and specialized services */}
              {(!isSpecialized && service.id !== 'modern-home' && service.id !== 'smart-lighting' && service.id !== 'luxury-office' && service.id !== 'modular-bedroom') && activeTab === 'materials' && (
                <div className="space-y-4">
                  <Select
                    label="Countertop Material"
                    options={currentConfig.options.materials || []}
                    value={configuration.material}
                    onChange={(value) => handleConfigChange('material', value)}
                    placeholder="Select material"
                  />
                  <Select
                    label="Cabinet Style"
                    options={[
                      { value: 'shaker', label: 'Shaker Style' },
                      { value: 'modern', label: 'Modern Flat Panel' },
                      { value: 'traditional', label: 'Traditional Raised Panel' }
                    ]}
                    value={configuration.cabinet}
                    onChange={(value) => handleConfigChange('cabinet', value)}
                    placeholder="Select cabinet style"
                  />
                </div>
              )}
              {(!isSpecialized && service.id !== 'modern-home' && service.id !== 'smart-lighting' && service.id !== 'luxury-office' && service.id !== 'modular-bedroom') && activeTab === 'appliances' && (
                <div>Appliances tab content</div>
              )}
              {(!isSpecialized && service.id !== 'modern-home' && service.id !== 'smart-lighting' && service.id !== 'luxury-office' && service.id !== 'modular-bedroom') && activeTab === 'lighting' && (
                <div>Lighting tab content</div>
              )}
              {/* Budget & Timeline removed for modern-home, smart-lighting, luxury-office, modular-bedroom, and specialized services */}
              {(!isSpecialized && service.id !== 'modern-home' && service.id !== 'smart-lighting' && service.id !== 'luxury-office' && service.id !== 'modular-bedroom') && (
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <Select
                    label="Budget Range"
                    options={[ 
                      { value: '10k-25k', label: '$10,000 - $25,000' },
                      { value: '25k-50k', label: '$25,000 - $50,000' },
                      { value: '50k-100k', label: '$50,000 - $100,000' },
                      { value: '100k+', label: '$100,000+' }
                    ]}
                    value={configuration.budget}
                    onChange={(value) => handleConfigChange('budget', value)}
                    placeholder="Select budget range"
                  />
                  
                  <Select
                    label="Timeline"
                    options={[ 
                      { value: '1-2months', label: '1-2 Months' },
                      { value: '3-4months', label: '3-4 Months' },
                      { value: '5-6months', label: '5-6 Months' },
                      { value: 'flexible', label: 'Flexible' }
                    ]}
                    value={configuration.timeline}
                    onChange={(value) => handleConfigChange('timeline', value)}
                    placeholder="Select timeline"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer only for non-modern-home, non-smart-lighting, non-luxury-office, non-modular-bedroom, and non-specialized services */}
        {(!isSpecialized && service.id !== 'modern-home' && service.id !== 'smart-lighting' && service.id !== 'luxury-office' && service.id !== 'modular-bedroom') && (
          <div className="border-t border-border p-6 bg-secondary">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted">
                Configuration saved automatically
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="border-accent/20 text-accent hover:bg-accent/10"
                >
                  Save & Close
                </Button>
                <Button
                  variant="default"
                  iconName="Calculator"
                  iconPosition="left"
                  onClick={generateQuote}
                  className="bg-accent hover:bg-cta text-accent-foreground"
                >
                  Generate Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceConfigurator;