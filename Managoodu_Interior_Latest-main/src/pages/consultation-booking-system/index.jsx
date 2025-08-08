import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ConsultationTypeSelector from './components/ConsultationTypeSelector';
import CalendarInterface from './components/CalendarInterface';
import PreConsultationQuestionnaire from './components/PreConsultationQuestionnaire';
import InvestmentCalculator from './components/InvestmentCalculator';
import ConfirmationPage from './components/ConfirmationPage';

const ConsultationBookingSystem = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    { id: 1, title: 'Consultation Type', icon: 'Users' },
    { id: 2, title: 'Schedule', icon: 'Calendar' },
    { id: 3, title: 'Questionnaire', icon: 'ClipboardList' },
    { id: 4, title: 'Investment', icon: 'Calculator' },
    { id: 5, title: 'Confirmation', icon: 'CheckCircle' }
  ];

  // Load saved progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('consultationBookingProgress');
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      setCurrentStep(progress.currentStep || 1);
      setSelectedType(progress.selectedType || null);
      setSelectedSlot(progress.selectedSlot || null);
      setFormData(progress.formData || {});
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    const progress = {
      currentStep,
      selectedType,
      selectedSlot,
      formData
    };
    localStorage.setItem('consultationBookingProgress', JSON.stringify(progress));
  }, [currentStep, selectedType, selectedSlot, formData]);

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setTimeout(() => setCurrentStep(2), 500);
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setTimeout(() => setCurrentStep(3), 500);
  };

  const handleFormSubmit = () => {
    setIsLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep(4);
    }, 1500);
  };

  const handleInvestmentComplete = () => {
    setCurrentStep(5);
  };

  const handleStartOver = () => {
    setCurrentStep(1);
    setSelectedType(null);
    setSelectedSlot(null);
    setFormData({});
    localStorage.removeItem('consultationBookingProgress');
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return selectedType !== null;
      case 2:
        return selectedSlot !== null;
      case 3:
        return Object.keys(formData).length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const goToStep = (stepNumber) => {
    if (stepNumber <= currentStep || (stepNumber === currentStep + 1 && canProceedToNext())) {
      setCurrentStep(stepNumber);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ConsultationTypeSelector
            selectedType={selectedType}
            onTypeSelect={handleTypeSelect}
          />
        );
      case 2:
        return (
          <CalendarInterface
            selectedType={selectedType}
            selectedSlot={selectedSlot}
            onSlotSelect={handleSlotSelect}
          />
        );
      case 3:
        return (
          <PreConsultationQuestionnaire
            selectedType={selectedType}
            onFormSubmit={handleFormSubmit}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 4:
        return (
          <InvestmentCalculator
            selectedType={selectedType}
            formData={formData}
          />
        );
      case 5:
        return (
          <ConfirmationPage
            selectedType={selectedType}
            selectedSlot={selectedSlot}
            formData={formData}
            onStartOver={handleStartOver}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-semibold text-primary mb-6">
                Book Your Design
                <span className="text-accent block">Consultation</span>
              </h1>
              <p className="text-muted text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Transform your space with expert guidance. Our streamlined booking process connects you with our design team for a personalized consultation tailored to your vision and needs.
              </p>
            </div>

            {/* Progress Indicator */}
            {currentStep < 5 && (
              <div className="max-w-4xl mx-auto mb-12">
                <div className="flex items-center justify-between">
                  {steps.slice(0, -1).map((step, index) => (
                    <React.Fragment key={step.id}>
                      <div
                        onClick={() => goToStep(step.id)}
                        className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
                          step.id <= currentStep ? 'opacity-100' : 'opacity-50'
                        } ${
                          step.id < currentStep || (step.id === currentStep + 1 && canProceedToNext())
                            ? 'hover:opacity-80' :'cursor-not-allowed'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                          step.id === currentStep
                            ? 'bg-accent text-accent-foreground shadow-elevation'
                            : step.id < currentStep
                            ? 'bg-success text-white' :'bg-muted/20 text-muted'
                        }`}>
                          <Icon 
                            name={step.id < currentStep ? 'Check' : step.icon} 
                            size={20} 
                          />
                        </div>
                        <span className={`text-sm font-medium hidden sm:block ${
                          step.id <= currentStep ? 'text-primary' : 'text-muted'
                        }`}>
                          {step.title}
                        </span>
                      </div>
                      
                      {index < steps.length - 2 && (
                        <div className={`flex-1 h-0.5 mx-4 transition-colors duration-300 ${
                          step.id < currentStep ? 'bg-success' : 'bg-muted/20'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Icon name="Loader2" size={32} className="text-accent animate-spin" />
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-primary mb-2">
                  Processing Your Information
                </h3>
                <p className="text-muted">
                  Please wait while we prepare your consultation details...
                </p>
              </div>
            ) : (
              renderStepContent()
            )}
          </div>
        </section>

        {/* Navigation Controls */}
        {currentStep < 5 && currentStep > 1 && !isLoading && (
          <section className="py-8 border-t border-border bg-muted/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  iconName="ChevronLeft"
                  iconPosition="left"
                >
                  Previous Step
                </Button>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted">
                    Step {currentStep} of {steps.length - 1}
                  </span>
                </div>

                {currentStep === 4 ? (
                  <Button
                    variant="default"
                    onClick={handleInvestmentComplete}
                    iconName="Check"
                    iconPosition="right"
                    className="bg-accent hover:bg-cta"
                  >
                    Complete Booking
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={!canProceedToNext()}
                    iconName="ChevronRight"
                    iconPosition="right"
                    className="bg-accent hover:bg-cta disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next Step
                  </Button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Trust Indicators */}
        {currentStep === 1 && (
          <section className="py-16 bg-muted/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
                  Why Choose HitsPerfect?
                </h2>
                <p className="text-muted text-lg max-w-2xl mx-auto">
                  Join hundreds of satisfied clients who have transformed their spaces with our expert guidance
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Award" size={24} className="text-accent" />
                  </div>
                  <h3 className="font-medium text-primary mb-2">Award-Winning Design</h3>
                  <p className="text-sm text-muted">
                    Recognized by industry leaders for exceptional design excellence and client satisfaction
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Users" size={24} className="text-accent" />
                  </div>
                  <h3 className="font-medium text-primary mb-2">500+ Happy Clients</h3>
                  <p className="text-sm text-muted">
                    Trusted by homeowners and businesses to create spaces that inspire and delight
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Clock" size={24} className="text-accent" />
                  </div>
                  <h3 className="font-medium text-primary mb-2">15+ Years Experience</h3>
                  <p className="text-sm text-muted">
                    Decades of expertise in residential and commercial interior design projects
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <Icon name="Home" size={20} color="var(--color-accent-foreground)" />
                </div>
                <div>
                  <span className="font-playfair text-xl font-semibold">HitsPerfect</span>
                  <span className="block text-sm opacity-80 -mt-1">Interiors</span>
                </div>
              </div>
              <p className="text-primary-foreground/80 mb-4 max-w-md">
                Transforming spaces into personalized sanctuaries that reflect your unique style and enhance your daily life.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span className="text-sm">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span className="text-sm">hello@hitsperfect.com</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><a href="/immersive-homepage" className="hover:text-accent transition-colors">Home</a></li>
                <li><a href="/project-transformations-gallery" className="hover:text-accent transition-colors">Gallery</a></li>
                <li><a href="/interactive-design-services-hub" className="hover:text-accent transition-colors">Services</a></li>
                <li><a href="/about-design-philosophy" className="hover:text-accent transition-colors">About</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Residential Design</li>
                <li>Commercial Spaces</li>
                <li>Kitchen Renovation</li>
                <li>Smart Home Integration</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} HitsPerfect Interiors. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ConsultationBookingSystem;