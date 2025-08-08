import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ConsultationTypeSelector = ({ selectedType, onTypeSelect }) => {
  const consultationTypes = [
    {
      id: 'initial-design',
      title: 'Initial Design Consultation',
      duration: '90 minutes',
      price: 'Complimentary',
      description: 'Perfect for exploring design possibilities and understanding your vision',
      features: [
        'Space assessment and potential analysis',
        'Style preference discussion',
        'Budget planning guidance',
        'Timeline establishment'
      ],
      icon: 'Home',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      popular: true
    },
    {
      id: 'kitchen-renovation',
      title: 'Kitchen Renovation Planning',
      duration: '120 minutes',
      price: '$150',
      description: 'Comprehensive kitchen transformation planning with 3D visualization',
      features: [
        'Detailed space measurement',
        'Appliance and layout planning',
        '3D design visualization',
        'Material and finish selection'
      ],
      icon: 'ChefHat',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?w=400&h=300&fit=crop'
    },
    {
      id: 'complete-home',
      title: 'Complete Home Transformation',
      duration: '180 minutes',
      price: '$250',
      description: 'Whole-home design strategy with room-by-room planning',
      features: [
        'Comprehensive home assessment',
        'Multi-room design coordination',
        'Phased implementation planning',
        'Investment prioritization'
      ],
      icon: 'Building',
      image: 'https://images.pixabay.com/photo/2017/03/28/12/10/chairs-2181947_1280.jpg?w=400&h=300&fit=crop'
    },
    {
      id: 'luxury-office',
      title: 'Luxury Office Design',
      duration: '120 minutes',
      price: '$200',
      description: 'Professional workspace design that enhances productivity and brand',
      features: [
        'Workflow optimization analysis',
        'Brand integration planning',
        'Technology integration',
        'Employee wellness considerations'
      ],
      icon: 'Briefcase',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
          Choose Your Consultation Type
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Select the consultation that best matches your project needs. Each session is tailored to provide maximum value for your specific design goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {consultationTypes.map((type) => (
          <div
            key={type.id}
            onClick={() => onTypeSelect(type)}
            className={`relative bg-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-elevation group ${
              selectedType?.id === type.id
                ? 'ring-2 ring-accent shadow-elevation'
                : 'hover:shadow-lg'
            }`}
          >
            {type.popular && (
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}

            <div className="relative h-48 overflow-hidden">
              <Image
                src={type.image}
                alt={type.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                <div className="w-10 h-10 bg-accent/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Icon name={type.icon} size={20} color="white" />
                </div>
                <div>
                  <div className="text-white font-medium">{type.duration}</div>
                  <div className="text-accent font-semibold">{type.price}</div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                {type.title}
              </h3>
              <p className="text-muted mb-4 leading-relaxed">
                {type.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-medium text-primary text-sm uppercase tracking-wide">
                  What's Included:
                </h4>
                <ul className="space-y-1">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-muted">
                      <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`mt-4 p-3 rounded-lg transition-colors duration-200 ${
                selectedType?.id === type.id
                  ? 'bg-accent/10 border border-accent/20' :'bg-muted/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-primary">
                    {selectedType?.id === type.id ? 'Selected' : 'Select This Option'}
                  </span>
                  <Icon 
                    name={selectedType?.id === type.id ? 'CheckCircle' : 'Circle'} 
                    size={20} 
                    className={selectedType?.id === type.id ? 'text-accent' : 'text-muted'} 
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConsultationTypeSelector;