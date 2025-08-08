import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ClientTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Jennifer & Michael Harrison",
      location: "Manhattan Penthouse",
      project: "Complete Home Transformation",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop",
      rating: 5,
      quote: `Working with HitsPerfect was transformative in every sense. Sarah and her team didn't just redesign our space—they reimagined how we live. Every morning, I wake up in what feels like a luxury hotel, but it's unmistakably our home. The attention to detail is extraordinary, and the way they incorporated our art collection was pure genius.`,
      transformation: "Our 3,500 sq ft penthouse went from dated and compartmentalized to a flowing, light-filled sanctuary that perfectly balances entertaining spaces with intimate family areas.",
      timeline: "4 months",
      investment: "$450K",
      beforeImage: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=300&h=200&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "David Chen",
      location: "Brooklyn Townhouse",
      project: "Modern Family Living",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      rating: 5,
      quote: `As a tech executive with three kids, I needed a home that could handle chaos while still feeling sophisticated. HitsPerfect delivered beyond my wildest expectations. The smart storage solutions are invisible yet incredibly functional, and the kids' spaces are both playful and elegant. My wife says it's like living in a design magazine that actually works for real life.`,
      transformation: "Converted a traditional 4-story townhouse into a modern family haven with integrated technology, flexible spaces, and child-friendly luxury finishes.",
      timeline: "5 months",
      investment: "$320K",
      beforeImage: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=300&h=200&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      location: "SoHo Loft",
      project: "Artist\'s Creative Sanctuary",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      rating: 5,
      quote: `As a professional artist, my space needs to inspire creativity while showcasing my work. Sarah understood my vision immediately and created something even better than I imagined. The natural light optimization and flexible gallery walls have transformed how I work and live. Clients are constantly amazed when they visit my studio.`,
      transformation: "Transformed a raw industrial loft into a sophisticated artist's studio and living space with custom lighting, moveable walls, and integrated storage for art supplies.",
      timeline: "3 months",
      investment: "$180K",
      beforeImage: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=300&h=200&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop"
    }
  ];

  const stats = [
    { label: "Client Satisfaction", value: "98%", icon: "Heart" },
    { label: "Projects Completed", value: "500+", icon: "CheckCircle" },
    { label: "Repeat Clients", value: "85%", icon: "RefreshCw" },
    { label: "Referral Rate", value: "92%", icon: "Users" }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-1 bg-success rounded-full"></div>
            <span className="font-inter text-sm font-medium text-success uppercase tracking-wider">
              Client Stories
            </span>
            <div className="w-12 h-1 bg-success rounded-full"></div>
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary">
            Transformation Stories
          </h2>
          <p className="font-inter text-lg text-muted max-w-3xl mx-auto leading-relaxed">
            Real stories from real clients whose lives have been transformed through thoughtful design. These aren't just beautiful spaces—they're better ways of living.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="bg-gradient-to-br from-background to-secondary rounded-2xl shadow-elevation border border-border/20 overflow-hidden mb-12">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Content */}
            <div className="p-8 lg:p-12">
              <div className="space-y-6">
                {/* Client Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden shadow-elevation">
                    <Image
                      src={testimonials[activeTestimonial].image}
                      alt={testimonials[activeTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-primary">
                      {testimonials[activeTestimonial].name}
                    </h3>
                    <p className="font-inter text-sm text-muted">
                      {testimonials[activeTestimonial].location} • {testimonials[activeTestimonial].project}
                    </p>
                    <div className="flex items-center space-x-1 mt-1">
                      {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                        <Icon key={i} name="Star" size={14} className="text-warning fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="relative">
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon name="Quote" size={16} className="text-accent" />
                  </div>
                  <blockquote className="font-inter text-lg text-foreground leading-relaxed italic pl-8">
                    {testimonials[activeTestimonial].quote}
                  </blockquote>
                </div>

                {/* Project Details */}
                <div className="bg-accent/5 p-6 rounded-xl space-y-4">
                  <h4 className="font-inter text-sm font-semibold text-primary uppercase tracking-wider">
                    Project Transformation
                  </h4>
                  <p className="font-inter text-sm text-muted leading-relaxed">
                    {testimonials[activeTestimonial].transformation}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/20">
                    <div>
                      <span className="font-inter text-xs text-muted uppercase tracking-wider">Timeline</span>
                      <p className="font-inter text-sm font-semibold text-primary">
                        {testimonials[activeTestimonial].timeline}
                      </p>
                    </div>
                    <div>
                      <span className="font-inter text-xs text-muted uppercase tracking-wider">Investment</span>
                      <p className="font-inter text-sm font-semibold text-primary">
                        {testimonials[activeTestimonial].investment}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Before/After Images */}
            <div className="relative">
              <div className="grid grid-cols-2 h-full">
                <div className="relative overflow-hidden">
                  <Image
                    src={testimonials[activeTestimonial].beforeImage}
                    alt="Before transformation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="font-inter text-sm font-medium text-white bg-error/90 px-3 py-1 rounded-full backdrop-blur-sm">
                      Before
                    </span>
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <Image
                    src={testimonials[activeTestimonial].afterImage}
                    alt="After transformation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                  <div className="absolute bottom-4 right-4">
                    <span className="font-inter text-sm font-medium text-white bg-success/90 px-3 py-1 rounded-full backdrop-blur-sm">
                      After
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center space-x-4 mb-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                activeTestimonial === index
                  ? 'border-accent bg-accent/10' :'border-border/20 hover:border-accent/50'
              }`}
            >
              <Image
                src={testimonials[index].image}
                alt={testimonials[index].name}
                className="w-full h-full object-cover rounded-full"
              />
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center space-y-4 p-6 bg-gradient-to-br from-accent/5 to-cta/5 rounded-xl"
            >
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                <Icon name={stat.icon} size={24} className="text-success" />
              </div>
              <div>
                <div className="font-playfair text-3xl font-bold text-primary">{stat.value}</div>
                <div className="font-inter text-sm text-muted">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;