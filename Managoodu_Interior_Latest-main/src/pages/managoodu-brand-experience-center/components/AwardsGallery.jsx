import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AwardsGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const awards = [
    {
      title: "Luxury Interior Design Excellence",
      organization: "International Design Awards",
      year: "2024",
      category: "excellence",
      description: "Recognized for outstanding innovation in luxury residential design"
    },
    {
      title: "Best Residential Project",
      organization: "South India Design Council",
      year: "2024", 
      category: "residential",
      description: "Villa transformation project in Bangalore showcasing cultural fusion"
    },
    {
      title: "Sustainable Design Innovation",
      organization: "Green Building Council",
      year: "2023",
      category: "sustainability",
      description: "Leading sustainable luxury design practices across South India"
    },
    {
      title: "Client Satisfaction Excellence",
      organization: "Luxury Lifestyle Awards",
      year: "2023",
      category: "service",
      description: "Consistently exceeding client expectations in service delivery"
    },
    {
      title: "Commercial Space Innovation",
      organization: "Hospitality Design Awards",
      year: "2023",
      category: "commercial",
      description: "Boutique hotel project redefining hospitality space design"
    },
    {
      title: "Cultural Heritage Integration",
      organization: "Heritage Preservation Society",
      year: "2022",
      category: "heritage",
      description: "Masterful integration of traditional elements with modern luxury"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Awards', icon: 'Award' },
    { id: 'excellence', label: 'Excellence', icon: 'Star' },
    { id: 'residential', label: 'Residential', icon: 'Home' },
    { id: 'commercial', label: 'Commercial', icon: 'Building' },
    { id: 'sustainability', label: 'Sustainability', icon: 'Leaf' },
    { id: 'service', label: 'Service', icon: 'Heart' },
    { id: 'heritage', label: 'Heritage', icon: 'Crown' }
  ];

  const filteredAwards = selectedCategory === 'all' 
    ? awards 
    : awards.filter(award => award.category === selectedCategory);

  return (
    <section className="py-20 bg-gradient-to-br from-background to-accent/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="Trophy" size={28} className="text-accent" />
            </div>
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Awards & Recognition
          </h2>
          <p className="font-inter text-xl text-muted max-w-3xl mx-auto">
            Our commitment to excellence has been recognized by industry leaders 
            and celebrated by clients across South India.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-accent text-accent-foreground shadow-elevation'
                  : 'bg-surface text-muted hover:text-accent hover:bg-accent/10 border border-border/10'
              }`}
            >
              <Icon name={category.icon} size={18} />
              <span className="font-inter font-medium text-sm">{category.label}</span>
            </button>
          ))}
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAwards.map((award, index) => (
            <div
              key={index}
              className="group bg-surface rounded-2xl p-8 border border-border/10 hover:shadow-elevation-lg transition-all duration-500 hover:-translate-y-1"
            >
              {/* Award Icon */}
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <Icon name="Award" size={28} className="text-accent" />
              </div>

              {/* Award Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-playfair text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    {award.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-inter text-accent font-medium">
                      {award.organization}
                    </span>
                    <span className="font-inter text-muted">
                      {award.year}
                    </span>
                  </div>
                </div>

                <p className="font-inter text-muted leading-relaxed">
                  {award.description}
                </p>

                {/* Category Badge */}
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-accent/10 rounded-full">
                  <Icon 
                    name={categories.find(cat => cat.id === award.category)?.icon || 'Award'} 
                    size={14} 
                    className="text-accent" 
                  />
                  <span className="font-inter text-xs font-medium text-accent">
                    {categories.find(cat => cat.id === award.category)?.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recognition Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '25+', label: 'Industry Awards' },
            { number: '15+', label: 'Years of Excellence' },
            { number: '500+', label: 'Happy Clients' },
            { number: '100%', label: 'Client Satisfaction' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-playfair text-3xl font-bold text-accent mb-2">{stat.number}</div>
              <div className="font-inter text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-surface rounded-2xl p-8 border border-border/10 max-w-2xl mx-auto">
            <h3 className="font-playfair text-2xl font-bold text-primary mb-4">
              Experience Award-Winning Design
            </h3>
            <p className="font-inter text-muted mb-6">
              Join the ranks of our satisfied clients and experience the difference 
              that award-winning design expertise can make in your space.
            </p>
            <button className="inline-flex items-center space-x-2 bg-accent hover:bg-cta text-accent-foreground px-8 py-3 rounded-lg font-inter font-medium transition-colors">
              <Icon name="Calendar" size={18} />
              <span>Schedule Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsGallery;