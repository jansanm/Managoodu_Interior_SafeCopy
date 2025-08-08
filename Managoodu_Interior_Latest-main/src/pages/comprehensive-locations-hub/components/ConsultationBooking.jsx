import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ConsultationBooking = () => {
  const [selectedCity, setSelectedCity] = useState('');
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const cities = [
    'Bangalore', 'Mangalore', 'Mysore', 'Ernakulam', 'Calicut', 'Thrissur', 
    'Kollam', 'Trivandrum', 'Kannur', 'Kottayam', 'Chennai', 'Coimbatore', 
    'Nagercoil', 'Madurai', 'Hyderabad', 'Pune', 'Navi Mumbai', 'Mumbai'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle consultation booking logic
    console.log('Booking consultation for:', { selectedCity, contactInfo });
  };

  return (
    <div className="bg-surface rounded-2xl p-8 shadow-elevation-lg max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Calendar" size={28} className="text-accent" />
        </div>
        <h3 className="font-playfair text-2xl font-bold text-primary mb-2">
          Book Your Local Consultation
        </h3>
        <p className="font-inter text-muted">
          Connect with our design specialists in your area for a personalized experience
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">
              Your Name
            </label>
            <Input
              type="text"
              placeholder="Enter your name"
              value={contactInfo.name}
              onChange={(e) => setContactInfo(prev => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-primary mb-2">
              Phone Number
            </label>
            <Input
              type="tel"
              placeholder="Enter your phone"
              value={contactInfo.phone}
              onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary mb-2">
            Email Address
          </label>
          <Input
            type="email"
            placeholder="Enter your email"
            value={contactInfo.email}
            onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary mb-2">
            Preferred Location
          </label>
          <Select
            value={selectedCity}
            onValueChange={setSelectedCity}
            placeholder="Select your city"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            iconName="Calendar"
            iconPosition="left"
            className="flex-1 bg-accent hover:bg-cta text-accent-foreground"
          >
            Book In-Person Consultation
          </Button>
          
          <Button
            type="button"
            variant="outline"
            size="lg"
            iconName="Video"
            iconPosition="left"
            className="flex-1 border-accent text-accent hover:bg-accent/10"
          >
            Virtual Consultation
          </Button>
        </div>
      </form>

      <div className="mt-8 p-6 bg-accent/5 rounded-xl">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-accent mt-0.5" />
          <div>
            <h4 className="font-inter font-semibold text-primary text-sm mb-1">
              What to Expect
            </h4>
            <p className="text-sm text-muted leading-relaxed">
              Our local specialists will visit your space, understand your vision, 
              and provide personalized recommendations based on regional preferences 
              and your unique lifestyle needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationBooking;