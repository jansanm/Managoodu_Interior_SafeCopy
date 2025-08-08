import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ConfirmationPage = ({ selectedType, selectedSlot, formData, onStartOver }) => {
  const preparationGuides = [
    {
      title: 'Gather Inspiration',
      description: 'Collect images, magazine clippings, or Pinterest boards that represent your style preferences',
      icon: 'Image'
    },
    {
      title: 'Measure Your Space',
      description: 'Have room dimensions ready, including ceiling height and any architectural features',
      icon: 'Ruler'
    },
    {
      title: 'List Current Challenges',
      description: 'Note any functional issues, storage needs, or areas that aren\'t working for you',
      icon: 'ClipboardList'
    },
    {
      title: 'Budget Considerations',
      description: 'Think about your investment priorities and any must-have elements for your space',
      icon: 'DollarSign'
    }
  ];

  const relevantProjects = [
    {
      id: 1,
      title: 'Modern Living Room Transformation',
      description: 'Complete redesign with custom built-ins and smart lighting',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      style: 'Modern Minimalist',
      budget: '$45,000'
    },
    {
      id: 2,
      title: 'Luxury Kitchen Renovation',
      description: 'High-end finishes with custom cabinetry and premium appliances',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?w=400&h=300&fit=crop',
      style: 'Contemporary Chic',
      budget: '$85,000'
    },
    {
      id: 3,
      title: 'Executive Office Design',
      description: 'Professional workspace with integrated technology and custom furniture',
      image: 'https://images.pixabay.com/photo/2017/03/28/12/10/chairs-2181947_1280.jpg?w=400&h=300&fit=crop',
      style: 'Luxury Glam',
      budget: '$35,000'
    }
  ];

  const nextSteps = [
    {
      step: 1,
      title: 'Consultation Confirmation',
      description: 'You\'ll receive a confirmation email with meeting details and preparation guide',
      timeline: 'Within 1 hour'
    },
    {
      step: 2,
      title: 'Pre-Consultation Call',
      description: 'Brief call to confirm details and answer any preliminary questions',
      timeline: '24-48 hours before'
    },
    {
      step: 3,
      title: 'Design Consultation',
      description: 'In-depth discussion about your project, space assessment, and initial concepts',
      timeline: 'Scheduled date'
    },
    {
      step: 4,
      title: 'Proposal & Next Steps',
      description: 'Detailed proposal with design concepts, timeline, and investment breakdown',
      timeline: '3-5 business days after'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      role: 'Homeowner',
      content: `The consultation was incredibly thorough and inspiring. The designer really listened to our needs and came prepared with relevant examples. We felt confident moving forward with the full project.`,
      rating: 5,
      avatar: 'https://randomuser.me/api/portraits/women/32.jpg'
    },
    {
      id: 2,
      name: 'David Chen',
      role: 'Business Owner',
      content: `Professional, knowledgeable, and creative. The consultation gave us a clear vision for our office renovation and realistic expectations for timeline and budget.`,
      rating: 5,
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Confirmation Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="CheckCircle" size={32} color="white" />
        </div>
        <h1 className="font-playfair text-4xl font-semibold text-primary mb-4">
          Consultation Confirmed!
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Thank you for booking your consultation with HitsPerfect Interiors. We're excited to help bring your design vision to life.
        </p>
      </div>

      {/* Appointment Details */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-gradient-to-br from-accent/5 to-cta/5 rounded-2xl p-8 border border-accent/20">
          <h2 className="font-playfair text-2xl font-semibold text-primary mb-6 text-center">
            Your Appointment Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Icon name="Calendar" size={20} className="text-accent" />
                <div>
                  <div className="font-medium text-primary">Date & Time</div>
                  <div className="text-sm text-muted">
                    {new Date(selectedSlot?.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })} at {selectedSlot?.time}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Icon name={selectedSlot?.formatDetails?.icon} size={20} className="text-accent" />
                <div>
                  <div className="font-medium text-primary">Format</div>
                  <div className="text-sm text-muted">{selectedSlot?.formatDetails?.title}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Icon name="Clock" size={20} className="text-accent" />
                <div>
                  <div className="font-medium text-primary">Duration</div>
                  <div className="text-sm text-muted">{selectedType?.duration}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Icon name="DollarSign" size={20} className="text-accent" />
                <div>
                  <div className="font-medium text-primary">Investment</div>
                  <div className="text-sm text-muted">{selectedType?.price}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-accent/20">
            <div className="flex items-center space-x-3">
              <Icon name="User" size={20} className="text-accent" />
              <div>
                <div className="font-medium text-primary">Consultation Type</div>
                <div className="text-sm text-muted">{selectedType?.title}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preparation Guide */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
            How to Prepare
          </h2>
          <p className="text-muted text-lg">
            Make the most of your consultation by preparing these items in advance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {preparationGuides.map((guide, index) => (
            <div key={index} className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={guide.icon} size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-medium text-primary mb-2">{guide.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{guide.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Relevant Projects */}
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
            Projects Similar to Yours
          </h2>
          <p className="text-muted text-lg">
            Get inspired by transformations that match your style and scope
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relevantProjects.map((project) => (
            <div key={project.id} className="bg-card rounded-xl overflow-hidden border border-border group hover:shadow-elevation transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                    {project.style}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted mb-4">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">{project.budget}</span>
                  <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                    View Project
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What to Expect */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
            What Happens Next
          </h2>
          <p className="text-muted text-lg">
            Here's what you can expect in the coming days and weeks
          </p>
        </div>

        <div className="space-y-6">
          {nextSteps.map((step) => (
            <div key={step.step} className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-accent-foreground font-semibold">{step.step}</span>
              </div>
              <div className="flex-1 pb-6 border-b border-border last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-primary">{step.title}</h3>
                  <span className="text-sm text-accent font-medium">{step.timeline}</span>
                </div>
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Testimonials */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted text-lg">
            Hear from clients about their consultation experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center space-x-1 mb-4">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <Icon key={index} name="Star" size={16} className="text-accent fill-current" />
                ))}
              </div>
              
              <p className="text-muted mb-4 leading-relaxed">"{testimonial.content}"</p>
              
              <div className="flex items-center space-x-3">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-primary">{testimonial.name}</div>
                  <div className="text-sm text-muted">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
          <Button
            variant="outline"
            size="lg"
            iconName="Calendar"
            iconPosition="left"
            onClick={() => window.open('https://calendar.google.com', '_blank')}
          >
            Add to Calendar
          </Button>
          
          <Button
            variant="default"
            size="lg"
            iconName="MessageCircle"
            iconPosition="left"
            className="bg-accent hover:bg-cta"
            onClick={() => window.location.href = '/client-collaboration-board'}
          >
            Access Collaboration Board
          </Button>
        </div>

        <div className="pt-6">
          <Button
            variant="ghost"
            onClick={onStartOver}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Book Another Consultation
          </Button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="max-w-2xl mx-auto bg-muted/5 rounded-xl p-6 text-center">
        <h3 className="font-playfair text-xl font-semibold text-primary mb-4">
          Questions About Your Consultation?
        </h3>
        <p className="text-muted mb-4">
          Our team is here to help. Contact us if you need to reschedule or have any questions.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
          <div className="flex items-center space-x-2">
            <Icon name="Phone" size={16} className="text-accent" />
            <span className="text-sm text-primary">(555) 123-4567</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Mail" size={16} className="text-accent" />
            <span className="text-sm text-primary">hello@hitsperfect.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;