import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';


const InvestmentCalculator = ({ selectedType, formData }) => {
  const [calculatorData, setCalculatorData] = useState({
    roomType: '',
    roomSize: '',
    designLevel: '',
    includedServices: [],
    timeline: ''
  });

  const [estimatedCost, setEstimatedCost] = useState(null);

  const roomTypes = [
    { value: 'living-room', label: 'Living Room' },
    { value: 'bedroom', label: 'Bedroom' },
    { value: 'kitchen', label: 'Kitchen' },
    { value: 'bathroom', label: 'Bathroom' },
    { value: 'dining-room', label: 'Dining Room' },
    { value: 'home-office', label: 'Home Office' },
    { value: 'whole-home', label: 'Whole Home' }
  ];

  const roomSizes = [
    { value: 'small', label: 'Small (< 150 sq ft)' },
    { value: 'medium', label: 'Medium (150-300 sq ft)' },
    { value: 'large', label: 'Large (300-500 sq ft)' },
    { value: 'extra-large', label: 'Extra Large (500+ sq ft)' }
  ];

  const designLevels = [
    { 
      value: 'refresh', 
      label: 'Design Refresh',
      description: 'New accessories, paint, and minor updates',
      multiplier: 1
    },
    { 
      value: 'redesign', 
      label: 'Complete Redesign',
      description: 'New furniture, lighting, and major changes',
      multiplier: 2.5
    },
    { 
      value: 'renovation', 
      label: 'Full Renovation',
      description: 'Structural changes, custom work, premium finishes',
      multiplier: 4
    }
  ];

  const serviceOptions = [
    { id: 'design-consultation', label: 'Design Consultation', cost: 500 },
    { id: 'space-planning', label: '3D Space Planning', cost: 800 },
    { id: 'custom-furniture', label: 'Custom Furniture Design', cost: 2000 },
    { id: 'project-management', label: 'Project Management', cost: 1500 },
    { id: 'styling-installation', label: 'Styling & Installation', cost: 1200 },
    { id: 'smart-home', label: 'Smart Home Integration', cost: 3000 }
  ];

  const baseCosts = {
    'living-room': { small: 8000, medium: 15000, large: 25000, 'extra-large': 40000 },
    'bedroom': { small: 6000, medium: 12000, large: 20000, 'extra-large': 30000 },
    'kitchen': { small: 15000, medium: 30000, large: 50000, 'extra-large': 75000 },
    'bathroom': { small: 8000, medium: 15000, large: 25000, 'extra-large': 35000 },
    'dining-room': { small: 5000, medium: 10000, large: 18000, 'extra-large': 28000 },
    'home-office': { small: 4000, medium: 8000, large: 15000, 'extra-large': 22000 },
    'whole-home': { small: 50000, medium: 100000, large: 200000, 'extra-large': 350000 }
  };

  useEffect(() => {
    calculateEstimate();
  }, [calculatorData]);

  const calculateEstimate = () => {
    const { roomType, roomSize, designLevel, includedServices } = calculatorData;
    
    if (!roomType || !roomSize || !designLevel) {
      setEstimatedCost(null);
      return;
    }

    const baseCost = baseCosts[roomType]?.[roomSize] || 0;
    const levelMultiplier = designLevels.find(level => level.value === designLevel)?.multiplier || 1;
    const servicesCost = includedServices.reduce((total, serviceId) => {
      const service = serviceOptions.find(s => s.id === serviceId);
      return total + (service?.cost || 0);
    }, 0);

    const totalCost = (baseCost * levelMultiplier) + servicesCost;
    
    setEstimatedCost({
      baseCost: baseCost * levelMultiplier,
      servicesCost,
      totalCost,
      range: {
        min: Math.round(totalCost * 0.8),
        max: Math.round(totalCost * 1.2)
      }
    });
  };

  const handleServiceToggle = (serviceId) => {
    const currentServices = calculatorData.includedServices || [];
    const updatedServices = currentServices.includes(serviceId)
      ? currentServices.filter(id => id !== serviceId)
      : [...currentServices, serviceId];
    
    setCalculatorData(prev => ({
      ...prev,
      includedServices: updatedServices
    }));
  };

  const costBreakdown = [
    {
      category: 'Design & Planning',
      percentage: 15,
      description: 'Consultation, space planning, design development'
    },
    {
      category: 'Furniture & Decor',
      percentage: 40,
      description: 'Furniture, lighting, accessories, artwork'
    },
    {
      category: 'Materials & Finishes',
      percentage: 25,
      description: 'Paint, flooring, window treatments, hardware'
    },
    {
      category: 'Labor & Installation',
      percentage: 20,
      description: 'Professional installation, project management'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
          Investment Calculator
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Get a personalized estimate for your design project. This tool helps you understand potential costs and plan your investment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-playfair text-xl font-semibold text-primary mb-4">
              Project Details
            </h3>
            
            <div className="space-y-4">
              <Select
                label="Room Type"
                options={roomTypes}
                value={calculatorData.roomType}
                onChange={(value) => setCalculatorData(prev => ({ ...prev, roomType: value }))}
                placeholder="Select room type"
              />

              <Select
                label="Room Size"
                options={roomSizes}
                value={calculatorData.roomSize}
                onChange={(value) => setCalculatorData(prev => ({ ...prev, roomSize: value }))}
                placeholder="Select room size"
              />

              <div>
                <label className="block text-sm font-medium text-primary mb-3">
                  Design Level
                </label>
                <div className="space-y-3">
                  {designLevels.map((level) => (
                    <div
                      key={level.value}
                      onClick={() => setCalculatorData(prev => ({ ...prev, designLevel: level.value }))}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                        calculatorData.designLevel === level.value
                          ? 'bg-accent/10 border-2 border-accent' :'bg-muted/5 border border-border hover:border-accent/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-primary mb-1">{level.label}</h4>
                          <p className="text-sm text-muted">{level.description}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ml-3 ${
                          calculatorData.designLevel === level.value
                            ? 'border-accent bg-accent' :'border-muted'
                        }`}>
                          {calculatorData.designLevel === level.value && (
                            <Icon name="Check" size={12} color="var(--color-accent-foreground)" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-playfair text-xl font-semibold text-primary mb-4">
              Additional Services
            </h3>
            
            <div className="space-y-3">
              {serviceOptions.map((service) => (
                <div
                  key={service.id}
                  onClick={() => handleServiceToggle(service.id)}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-200 flex items-center justify-between ${
                    calculatorData.includedServices?.includes(service.id)
                      ? 'bg-accent/10 border border-accent/20' :'bg-muted/5 border border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      calculatorData.includedServices?.includes(service.id)
                        ? 'border-accent bg-accent' :'border-muted'
                    }`}>
                      {calculatorData.includedServices?.includes(service.id) && (
                        <Icon name="Check" size={12} color="var(--color-accent-foreground)" />
                      )}
                    </div>
                    <span className="font-medium text-primary">{service.label}</span>
                  </div>
                  <span className="text-sm font-medium text-accent">
                    +${service.cost.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {estimatedCost && (
            <div className="bg-gradient-to-br from-accent/5 to-cta/5 rounded-xl p-6 border border-accent/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Icon name="Calculator" size={20} color="var(--color-accent-foreground)" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-primary">
                    Estimated Investment
                  </h3>
                  <p className="text-sm text-muted">Based on your selections</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-center py-4">
                  <div className="text-3xl font-bold text-accent mb-2">
                    ${estimatedCost.range.min.toLocaleString()} - ${estimatedCost.range.max.toLocaleString()}
                  </div>
                  <p className="text-sm text-muted">Estimated project range</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-border/50">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted">Base Design Cost</span>
                    <span className="font-medium text-primary">
                      ${estimatedCost.baseCost.toLocaleString()}
                    </span>
                  </div>
                  {estimatedCost.servicesCost > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted">Additional Services</span>
                      <span className="font-medium text-primary">
                        ${estimatedCost.servicesCost.toLocaleString()}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2 border-t border-border/50">
                    <span className="font-medium text-primary">Total Estimate</span>
                    <span className="font-semibold text-accent text-lg">
                      ${estimatedCost.totalCost.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="font-playfair text-xl font-semibold text-primary mb-4">
              Cost Breakdown
            </h3>
            
            <div className="space-y-4">
              {costBreakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-primary">{item.category}</span>
                    <span className="text-accent font-semibold">{item.percentage}%</span>
                  </div>
                  <p className="text-sm text-muted">{item.description}</p>
                  <div className="w-full bg-muted/20 rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-warning/5 border border-warning/20 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} className="text-warning mt-0.5" />
              <div>
                <h4 className="font-medium text-primary mb-1">Important Note</h4>
                <p className="text-sm text-muted">
                  This is an estimated range based on typical projects. Your actual investment may vary based on specific requirements, material selections, and project complexity. We'll provide a detailed proposal during your consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentCalculator;