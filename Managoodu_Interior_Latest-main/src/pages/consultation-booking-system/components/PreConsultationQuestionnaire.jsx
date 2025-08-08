import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const PreConsultationQuestionnaire = ({ selectedType, onFormSubmit, formData, setFormData }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const projectScopes = [
    { value: 'single-room', label: 'Single Room' },
    { value: 'multiple-rooms', label: 'Multiple Rooms (2-3)' },
    { value: 'whole-home', label: 'Whole Home' },
    { value: 'commercial', label: 'Commercial Space' }
  ];

  const budgetRanges = [
    { value: '10k-25k', label: '$10,000 - $25,000' },
    { value: '25k-50k', label: '$25,000 - $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k-250k', label: '$100,000 - $250,000' },
    { value: '250k+', label: '$250,000+' }
  ];

  const timelines = [
    { value: '1-3months', label: '1-3 months' },
    { value: '3-6months', label: '3-6 months' },
    { value: '6-12months', label: '6-12 months' },
    { value: '12months+', label: '12+ months' },
    { value: 'flexible', label: 'Flexible timeline' }
  ];

  const stylePreferences = [
    { id: 'modern', label: 'Modern Minimalist', description: 'Clean lines, neutral colors, uncluttered spaces' },
    { id: 'traditional', label: 'Classic Traditional', description: 'Timeless elegance, rich textures, warm colors' },
    { id: 'contemporary', label: 'Contemporary Chic', description: 'Current trends, bold accents, mixed materials' },
    { id: 'industrial', label: 'Industrial Edge', description: 'Raw materials, exposed elements, urban feel' },
    { id: 'scandinavian', label: 'Scandinavian', description: 'Light woods, cozy textures, functional design' },
    { id: 'luxury', label: 'Luxury Glam', description: 'High-end finishes, dramatic elements, sophisticated' }
  ];

  const priorities = [
    { id: 'functionality', label: 'Functionality & Flow' },
    { id: 'aesthetics', label: 'Visual Appeal' },
    { id: 'comfort', label: 'Comfort & Coziness' },
    { id: 'entertaining', label: 'Entertainment Spaces' },
    { id: 'storage', label: 'Storage Solutions' },
    { id: 'sustainability', label: 'Eco-Friendly Materials' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleStyleToggle = (styleId) => {
    const currentStyles = formData.stylePreferences || [];
    const updatedStyles = currentStyles.includes(styleId)
      ? currentStyles.filter(id => id !== styleId)
      : [...currentStyles, styleId];
    
    handleInputChange('stylePreferences', updatedStyles);
  };

  const handlePriorityToggle = (priorityId) => {
    const currentPriorities = formData.priorities || [];
    const updatedPriorities = currentPriorities.includes(priorityId)
      ? currentPriorities.filter(id => id !== priorityId)
      : [...currentPriorities, priorityId];
    
    handleInputChange('priorities', updatedPriorities);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-2">
                Project Overview
              </h3>
              <p className="text-muted">
                Help us understand the scope and scale of your project
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Project Scope"
                description="What areas will be included in this project?"
                options={projectScopes}
                value={formData.projectScope}
                onChange={(value) => handleInputChange('projectScope', value)}
                required
              />

              <Select
                label="Timeline"
                description="When would you like to complete this project?"
                options={timelines}
                value={formData.timeline}
                onChange={(value) => handleInputChange('timeline', value)}
                required
              />
            </div>

            <Input
              label="Specific Rooms or Areas"
              type="text"
              placeholder="e.g., Master bedroom, kitchen, living room..."
              description="List the specific spaces you'd like to focus on"
              value={formData.specificRooms}
              onChange={(e) => handleInputChange('specificRooms', e.target.value)}
            />

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Project Description
              </label>
              <textarea
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                rows={4}
                placeholder="Describe your vision, challenges, or specific goals for this project..."
                value={formData.projectDescription}
                onChange={(e) => handleInputChange('projectDescription', e.target.value)}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-2">
                Budget & Investment
              </h3>
              <p className="text-muted">
                Understanding your budget helps us provide the most relevant recommendations
              </p>
            </div>

            <Select
              label="Budget Range"
              description="What's your anticipated investment for this project?"
              options={budgetRanges}
              value={formData.budgetRange}
              onChange={(value) => handleInputChange('budgetRange', value)}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Budget Flexibility
                </label>
                <div className="space-y-2">
                  <Checkbox
                    label="I have a fixed budget"
                    checked={formData.budgetFlexibility === 'fixed'}
                    onChange={(e) => handleInputChange('budgetFlexibility', e.target.checked ? 'fixed' : '')}
                  />
                  <Checkbox
                    label="I can adjust for the right design"
                    checked={formData.budgetFlexibility === 'flexible'}
                    onChange={(e) => handleInputChange('budgetFlexibility', e.target.checked ? 'flexible' : '')}
                  />
                  <Checkbox
                    label="I'm exploring options"
                    checked={formData.budgetFlexibility === 'exploring'}
                    onChange={(e) => handleInputChange('budgetFlexibility', e.target.checked ? 'exploring' : '')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Investment Priorities
                </label>
                <div className="space-y-2">
                  <Checkbox
                    label="Quality materials and finishes"
                    checked={formData.investmentPriorities?.includes('quality')}
                    onChange={(e) => {
                      const current = formData.investmentPriorities || [];
                      const updated = e.target.checked 
                        ? [...current, 'quality']
                        : current.filter(p => p !== 'quality');
                      handleInputChange('investmentPriorities', updated);
                    }}
                  />
                  <Checkbox
                    label="Custom built-ins and furniture"
                    checked={formData.investmentPriorities?.includes('custom')}
                    onChange={(e) => {
                      const current = formData.investmentPriorities || [];
                      const updated = e.target.checked 
                        ? [...current, 'custom']
                        : current.filter(p => p !== 'custom');
                      handleInputChange('investmentPriorities', updated);
                    }}
                  />
                  <Checkbox
                    label="Smart home technology"
                    checked={formData.investmentPriorities?.includes('technology')}
                    onChange={(e) => {
                      const current = formData.investmentPriorities || [];
                      const updated = e.target.checked 
                        ? [...current, 'technology']
                        : current.filter(p => p !== 'technology');
                      handleInputChange('investmentPriorities', updated);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-2">
                Style Preferences
              </h3>
              <p className="text-muted">
                Select the design styles that resonate with you (choose multiple)
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stylePreferences.map((style) => (
                <div
                  key={style.id}
                  onClick={() => handleStyleToggle(style.id)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                    formData.stylePreferences?.includes(style.id)
                      ? 'bg-accent/10 border-2 border-accent' :'bg-card border border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-primary mb-1">{style.label}</h4>
                      <p className="text-sm text-muted">{style.description}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ml-3 ${
                      formData.stylePreferences?.includes(style.id)
                        ? 'border-accent bg-accent' :'border-muted'
                    }`}>
                      {formData.stylePreferences?.includes(style.id) && (
                        <Icon name="Check" size={12} color="var(--color-accent-foreground)" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Color Preferences
              </label>
              <textarea
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                rows={3}
                placeholder="Describe your color preferences, favorite palettes, or colors to avoid..."
                value={formData.colorPreferences}
                onChange={(e) => handleInputChange('colorPreferences', e.target.value)}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-2">
                Priorities & Lifestyle
              </h3>
              <p className="text-muted">
                Help us understand what matters most to you in your space
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-4">
                Design Priorities (select all that apply)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {priorities.map((priority) => (
                  <div
                    key={priority.id}
                    onClick={() => handlePriorityToggle(priority.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 flex items-center space-x-3 ${
                      formData.priorities?.includes(priority.id)
                        ? 'bg-accent/10 border border-accent/20' :'bg-card border border-border hover:border-accent/50'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      formData.priorities?.includes(priority.id)
                        ? 'border-accent bg-accent' :'border-muted'
                    }`}>
                      {formData.priorities?.includes(priority.id) && (
                        <Icon name="Check" size={12} color="var(--color-accent-foreground)" />
                      )}
                    </div>
                    <span className="font-medium text-primary">{priority.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Household Size"
                type="text"
                placeholder="e.g., 2 adults, 1 child, 2 pets"
                description="Who lives in this space?"
                value={formData.householdSize}
                onChange={(e) => handleInputChange('householdSize', e.target.value)}
              />

              <Input
                label="Lifestyle Considerations"
                type="text"
                placeholder="e.g., work from home, frequent entertaining"
                description="Any special lifestyle needs?"
                value={formData.lifestyleConsiderations}
                onChange={(e) => handleInputChange('lifestyleConsiderations', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Additional Notes
              </label>
              <textarea
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                rows={4}
                placeholder="Any additional information, inspiration, or specific requests you'd like to share..."
                value={formData.additionalNotes}
                onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
          Pre-Consultation Questionnaire
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          This information helps our designers prepare for your consultation and provide more personalized recommendations.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-primary">Step {currentStep} of {totalSteps}</span>
          <span className="text-sm text-muted">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-muted/20 rounded-full h-2">
          <div 
            className="bg-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto">
        {renderStepContent()}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between max-w-4xl mx-auto pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>

        <div className="flex items-center space-x-2">
          {Array.from({ length: totalSteps }, (_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                index + 1 <= currentStep ? 'bg-accent' : 'bg-muted/30'
              }`}
            />
          ))}
        </div>

        {currentStep < totalSteps ? (
          <Button
            variant="default"
            onClick={nextStep}
            iconName="ChevronRight"
            iconPosition="right"
            className="bg-accent hover:bg-cta"
          >
            Next Step
          </Button>
        ) : (
          <Button
            variant="default"
            onClick={onFormSubmit}
            iconName="Check"
            iconPosition="right"
            className="bg-accent hover:bg-cta"
          >
            Complete Questionnaire
          </Button>
        )}
      </div>
    </div>
  );
};

export default PreConsultationQuestionnaire;