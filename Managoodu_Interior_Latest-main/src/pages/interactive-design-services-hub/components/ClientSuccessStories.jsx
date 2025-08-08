import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ClientSuccessStories = () => {
  const [activeStory, setActiveStory] = useState(0);
  // Auto-loop every 5 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const successStories = [
    {
      id: 1,
      clientName: "Sarah",
      projectType: "Home Transformation",
      location: "Hyderabad, Telangana",
      duration: "4 months",
      beforeImage: "/assets/BF_1.png",
      afterImage: "/assets/AF_1.png",
      testimonial: `HitsPerfect didn't just redesign our living room—they transformed how we live and entertain.`,
      challenges: [
        "Outdated electrical system requiring complete rewiring",
        "Load-bearing wall modifications for open concept",
        "Integrating smart home technology seamlessly"
      ],
      results: [
        "40% increase in natural light throughout the home",
        "Reduced energy costs by 30% with smart systems",
        "Property value increased by $150,000",
        "Featured in Architectural Digest"
      ],
      favoriteFeature: "The kitchen island that transforms into a dining table for entertaining"
    },
    {
      id: 2,
      clientName: "Rakesh and Sowmya",
      projectType: "Kitchen Makeover",
      location: "Banjarahills, Telangana",
      duration: "3 months",
      beforeImage: "/assets/BF_2.png",
      afterImage: "/assets/AF_2.png",
      testimonial: `The attention to detail and quality of craftsmanship exceeded all our expectations.`,
      challenges: [
        "Noise reduction in busy Banjarahills location",
        "Maximizing natural light in kitchen",
        "Creating flexible spaces for different cooking needs"
      ],
      results: [
        "25% increase in kitchen efficiency",
        "Improved family satisfaction",
        "Featured in Local Design Magazine",
        "Reduced cooking time by 40%"
      ],
      favoriteFeature: "The custom cabinetry and smart storage solutions"
    },
    {
      id: 3,
      clientName: "Ramu and Radha",
      projectType: "Bedroom Retreat",
      location: "Chennai, Tamilnadu",
      duration: "6 weeks",
      beforeImage: "/assets/BF_3.png",
      afterImage: "/assets/AF_3.png",
      testimonial: `My bedroom has become my favorite space in the house—a true personal sanctuary.`,
      challenges: [
        "Accommodating custom wardrobes",
        "Creating adequate storage for extensive clothing",
        "Maintaining workflow efficiency during renovation"
      ],
      results: [
        "50% more storage capacity with custom solutions",
        "Reduced clutter by 30%",
        "Increased home value by $80,000",
        "Now hosts monthly family gatherings"
      ],
      favoriteFeature: "The hidden wardrobe with climate control for optimal preservation"
    }
  ];

  const currentStory = successStories[activeStory];

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Heart" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Client Success</span>
          </div>
          
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary mb-6">
            Transformation
            <span className="block text-accent">Stories</span>
          </h2>
          
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Real clients, real transformations. Discover how HitsPerfect has helped create extraordinary spaces that enhance daily life and increase property value.
          </p>
        </div>

        {/* Story Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-4 bg-card rounded-xl p-2 shadow-elevation">
            {successStories.map((story, index) => (
              <button
                key={story.id}
                onClick={() => setActiveStory(index)}
                className={`px-6 py-3 rounded-lg transition-all duration-300 ${
                  activeStory === index
                    ? 'bg-accent text-accent-foreground shadow-md'
                    : 'text-muted hover:text-foreground hover:bg-accent/10'
                }`}
              >
                <div className="text-sm font-medium">{story.clientName.split(' ')[0]}</div>
                <div className="text-xs opacity-80">{story.projectType.split(' ')[0]}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Story Content */}
        <div className="bg-card rounded-2xl overflow-hidden shadow-elevation">
          {/* Before/After Images */}
          <div className="grid md:grid-cols-2">
            <div className="relative group">
              <Image
                src={currentStory.beforeImage}
                alt={`${currentStory.projectType} - Before`}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-error/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-white">BEFORE</span>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <Image
                src={currentStory.afterImage}
                alt={`${currentStory.projectType} - After`}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-success/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-white">AFTER</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-12">
            {/* Client Info */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
              <div>
                <h3 className="font-playfair text-2xl font-bold text-primary mb-2">
                  {currentStory.clientName}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} />
                    <span>{currentStory.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} />
                    <span>{currentStory.duration}</span>
                  </div>
                  {/* Removed price and rating stars */}
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mt-4 lg:mt-0">
                {[...Array(currentStory.rating)].map((_, i) => (
                  <Icon key={i} name="Star" size={20} className="text-accent fill-current" />
                ))}
              </div>
            </div>

            {/* Project Type Badge */}
            <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
              <Icon name="Home" size={16} className="text-accent" />
              <span className="text-sm font-medium text-accent">{currentStory.projectType}</span>
            </div>

            {/* Testimonial */}
            <blockquote className="text-lg text-foreground leading-relaxed mb-8 italic">
              "{currentStory.testimonial}"
            </blockquote>

            {/* Challenges & Results */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-playfair text-xl font-semibold text-primary mb-4 flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={20} className="text-warning" />
                  <span>Challenges Overcome</span>
                </h4>
                <ul className="space-y-3">
                  {currentStory.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Icon name="ArrowRight" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                      <span className="text-muted text-sm">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-playfair text-xl font-semibold text-primary mb-4 flex items-center space-x-2">
                  <Icon name="TrendingUp" size={20} className="text-success" />
                  <span>Results Achieved</span>
                </h4>
                <ul className="space-y-3">
                  {currentStory.results.map((result, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="text-muted text-sm">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Favorite Feature */}
            <div className="bg-accent/5 rounded-xl p-6">
              <h4 className="font-playfair text-lg font-semibold text-primary mb-3 flex items-center space-x-2">
                <Icon name="Heart" size={18} className="text-accent" />
                <span>Client's Favorite Feature</span>
              </h4>
              <p className="text-muted italic">"{currentStory.favoriteFeature}"</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-accent to-cta rounded-2xl p-8 text-accent-foreground">
            <h3 className="font-playfair text-2xl font-bold mb-4">
              Ready to Create Your Success Story?
            </h3>
            <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
              Join our satisfied clients who have transformed their spaces and enhanced their lives with HitsPerfect's expert design services.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-white/90 text-primary px-6 py-3 rounded-lg font-medium hover:bg-white transition-colors duration-200 flex items-center space-x-2">
                <Icon name="Calendar" size={18} />
                <span>Start Your Project</span>
              </button>
              <button className="border border-white/30 text-accent-foreground px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors duration-200 flex items-center space-x-2">
                <Icon name="MessageCircle" size={18} />
                <span>View More Stories</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccessStories;