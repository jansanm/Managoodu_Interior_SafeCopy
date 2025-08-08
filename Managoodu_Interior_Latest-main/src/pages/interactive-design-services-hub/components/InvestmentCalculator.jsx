import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const InvestmentCalculator = () => {
  const [formData, setFormData] = useState({
    serviceType: '',
    roomSize: '',
    designComplexity: '',
    timeline: '',
    additionalServices: []
  });
  
  const [estimate, setEstimate] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const serviceOptions = [
    { value: 'modern-home', label: 'Modern Home Makeover', basePrice: 25000 },
    { value: 'kitchen-renovation', label: 'Kitchen Renovation', basePrice: 35000 },
    { value: 'smart-lighting', label: 'Smart Lighting Studio', basePrice: 8000 },
    { value: 'luxury-office', label: 'Luxury Office Space', basePrice: 40000 },
    { value: 'modular-bedroom', label: 'Modular Bedroom Designer', basePrice: 15000 }
  ];

  const roomSizeOptions = [
    { value: 'small', label: 'Small (< 200 sq ft)', multiplier: 0.8 },
    { value: 'medium', label: 'Medium (200-500 sq ft)', multiplier: 1.0 },
    { value: 'large', label: 'Large (500-1000 sq ft)', multiplier: 1.5 },
    { value: 'extra-large', label: 'Extra Large (> 1000 sq ft)', multiplier: 2.0 }
  ];

  const complexityOptions = [
    { value: 'basic', label: 'Basic Refresh', multiplier: 0.7 },
    { value: 'moderate', label: 'Moderate Renovation', multiplier: 1.0 },
    { value: 'extensive', label: 'Extensive Transformation', multiplier: 1.4 },
    { value: 'luxury', label: 'Luxury Custom Design', multiplier: 2.0 }
  ];

  const timelineOptions = [
    { value: 'rush', label: 'Rush (< 2 months)', multiplier: 1.3 },
    { value: 'standard', label: 'Standard (2-4 months)', multiplier: 1.0 },
    { value: 'extended', label: 'Extended (4-6 months)', multiplier: 0.9 },
    { value: 'flexible', label: 'Flexible (6+ months)', multiplier: 0.8 }
  ];

  const additionalServicesOptions = [
    { value: 'project-management', label: 'Full Project Management', price: 5000 },
    { value: '3d-visualization', label: '3D Visualization Package', price: 2500 },
    { value: 'smart-home', label: 'Smart Home Integration', price: 8000 },
    { value: 'custom-furniture', label: 'Custom Furniture Design', price: 12000 },
    { value: 'staging', label: 'Professional Staging', price: 3000 }
  ];

  const calculateEstimate = () => {
    if (!formData.serviceType || !formData.roomSize || !formData.designComplexity || !formData.timeline) {
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      const service = serviceOptions.find(s => s.value === formData.serviceType);
      const roomSize = roomSizeOptions.find(r => r.value === formData.roomSize);
      const complexity = complexityOptions.find(c => c.value === formData.designComplexity);
      const timeline = timelineOptions.find(t => t.value === formData.timeline);

      let basePrice = service.basePrice;
      basePrice *= roomSize.multiplier;
      basePrice *= complexity.multiplier;
      basePrice *= timeline.multiplier;

      const additionalCosts = formData.additionalServices.reduce((total, serviceValue) => {
        const additionalService = additionalServicesOptions.find(s => s.value === serviceValue);
        return total + (additionalService ? additionalService.price : 0);
      }, 0);

      const totalEstimate = basePrice + additionalCosts;
      const lowRange = Math.round(totalEstimate * 0.85);
      const highRange = Math.round(totalEstimate * 1.15);

      setEstimate({
        low: lowRange,
        high: highRange,
        average: Math.round(totalEstimate),
        breakdown: {
          baseService: Math.round(basePrice),
          additionalServices: additionalCosts,
          total: Math.round(totalEstimate)
        }
      });

      setIsCalculating(false);
    }, 1500);
  };

  useEffect(() => {
    if (formData.serviceType && formData.roomSize && formData.designComplexity && formData.timeline) {
      calculateEstimate();
    }
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAdditionalServicesChange = (value) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: Array.isArray(value) ? value : []
    }));
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Calculator" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Investment Planning</span>
          </div>
          
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Investment
            <span className="block text-accent">Calculator</span>
          </h2>
          
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Get an instant estimate for your design project. Our transparent pricing helps you plan your investment with confidence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Calculator Form */}
          <div className="bg-card rounded-2xl p-8 shadow-elevation">
            <h3 className="font-playfair text-2xl font-semibold text-primary mb-6">
              Project Details
            </h3>

            <div className="space-y-6">
              <Select
                label="Service Type"
                description="Choose the primary service you're interested in"
                options={serviceOptions}
                value={formData.serviceType}
                onChange={(value) => handleInputChange('serviceType', value)}
                placeholder="Select service type"
                required
              />

              <Select
                label="Room Size"
                description="Approximate size of the space to be designed"
                options={roomSizeOptions}
                value={formData.roomSize}
                onChange={(value) => handleInputChange('roomSize', value)}
                placeholder="Select room size"
                required
              />

              <Select
                label="Design Complexity"
                description="Level of renovation and customization required"
                options={complexityOptions}
                value={formData.designComplexity}
                onChange={(value) => handleInputChange('designComplexity', value)}
                placeholder="Select complexity level"
                required
              />

              <Select
                label="Project Timeline"
                description="Your preferred project completion timeframe"
                options={timelineOptions}
                value={formData.timeline}
                onChange={(value) => handleInputChange('timeline', value)}
                placeholder="Select timeline"
                required
              />

              <Select
                label="Additional Services"
                description="Optional services to enhance your project"
                options={additionalServicesOptions}
                value={formData.additionalServices}
                onChange={handleAdditionalServicesChange}
                placeholder="Select additional services"
                multiple
                searchable
              />
            </div>

            <div className="mt-8 p-4 bg-accent/5 rounded-lg">
              <div className="flex items-center space-x-2 text-sm text-muted">
                <Icon name="Info" size={16} />
                <span>Estimates are based on current market rates and may vary based on specific requirements.</span>
              </div>
            </div>
          </div>

          {/* Estimate Results */}
          <div className="bg-card rounded-2xl p-8 shadow-elevation">
            <h3 className="font-playfair text-2xl font-semibold text-primary mb-6">
              Investment Estimate
            </h3>

            {isCalculating ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-muted">Calculating your estimate...</p>
                </div>
              </div>
            ) : estimate ? (
              <div className="space-y-6">
                {/* Price Range */}
                <div className="text-center p-6 bg-gradient-to-r from-accent to-cta rounded-xl text-accent-foreground">
                  <div className="text-sm opacity-80 mb-2">Estimated Investment Range</div>
                  <div className="text-3xl font-bold">
                    ${estimate.low.toLocaleString()} - ${estimate.high.toLocaleString()}
                  </div>
                  <div className="text-sm opacity-80 mt-2">
                    Average: ${estimate.average.toLocaleString()}
                  </div>
                </div>

                {/* Breakdown */}
                <div className="space-y-4">
                  <h4 className="font-medium text-foreground">Cost Breakdown:</h4>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-muted">Base Service</span>
                      <span className="font-medium text-foreground">
                        ${estimate.breakdown.baseService.toLocaleString()}
                      </span>
                    </div>
                    
                    {estimate.breakdown.additionalServices > 0 && (
                      <div className="flex justify-between items-center py-2 border-b border-border">
                        <span className="text-muted">Additional Services</span>
                        <span className="font-medium text-foreground">
                          ${estimate.breakdown.additionalServices.toLocaleString()}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center py-2 font-semibold text-lg">
                      <span className="text-foreground">Total Estimate</span>
                      <span className="text-accent">
                        ${estimate.breakdown.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-6">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="Calendar"
                    iconPosition="left"
                    fullWidth
                    className="bg-accent hover:bg-cta text-accent-foreground"
                  >
                    Schedule Consultation
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="Download"
                    iconPosition="left"
                    fullWidth
                    className="border-accent/20 text-accent hover:bg-accent/10"
                  >
                    Download Detailed Quote
                  </Button>
                </div>

                {/* Disclaimer */}
                <div className="text-xs text-muted text-center pt-4 border-t border-border">
                  *Final pricing may vary based on specific requirements, material selections, and site conditions. This estimate is valid for 30 days.
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Icon name="Calculator" size={48} className="text-muted mx-auto mb-4" />
                <p className="text-muted">
                  Fill out the project details to get your personalized investment estimate.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestmentCalculator;