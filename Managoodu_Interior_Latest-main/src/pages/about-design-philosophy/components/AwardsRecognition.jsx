import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AwardsRecognition = () => {
  const awards = [
    {
      id: 1,
      title: "Interior Design Hall of Fame",
      organization: "American Society of Interior Designers",
      year: "2024",
      category: "Lifetime Achievement",
      description: "Recognized for outstanding contribution to the interior design industry and innovative approach to luxury residential spaces.",
      image: "/assets/Interior_19.jpg",
      icon: "Trophy"
    },
    {
      id: 2,
      title: "Best Luxury Home Design",
      organization: "Architectural Digest Design Awards",
      year: "2024",
      category: "Residential Excellence",
      description: "Awarded for the stunning transformation of a Manhattan penthouse that seamlessly blends modern luxury with timeless elegance.",
      image: "/assets/Best Luxury Home Design.jpg",
      icon: "Award"
    },
    {
      id: 3,
      title: "Sustainable Design Innovation",
      organization: "Green Building Council",
      year: "2023",
      category: "Environmental Excellence",
      description: "Honored for pioneering eco-friendly luxury design practices that don't compromise on style or comfort.",
      image: "/assets/Sustainable Design Innovation.jpg",
      icon: "Leaf"
    },
    {
      id: 4,
      title: "Designer of the Year",
      organization: "Luxury Living Magazine",
      year: "2023",
      category: "Industry Leadership",
      description: "Selected for exceptional creativity, client satisfaction, and influence on contemporary interior design trends.",
      image: "/assets/Designer of the Year.jpg",
      icon: "Star"
    }
  ];

  const mediaFeatures = [
    {
      id: 1,
      publication: "Architectural Digest",
      title: "The Future of Luxury Living",
      date: "March 2024",
      type: "Cover Story",
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=200&h=150&fit=crop"
    },
    {
      id: 2,
      publication: "Elle Decor",
      title: "Sustainable Luxury Redefined",
      date: "January 2024",
      type: "Feature Article",
      image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=200&h=150&fit=crop"
    },
    {
      id: 3,
      publication: "House Beautiful",
      title: "Design That Evolves",
      date: "November 2023",
      type: "Designer Spotlight",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=150&fit=crop"
    },
    {
      id: 4,
      publication: "Dezeen",
      title: "Innovation in Interior Architecture",
      date: "September 2023",
      type: "Industry Analysis",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=150&fit=crop"
    }
  ];

  const partnerships = [
    {
      name: "Restoration Hardware",
      type: "Luxury Furnishings",
      logo: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=100&h=60&fit=crop"
    },
    {
      name: "West Elm",
      type: "Modern Design",
      logo: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=100&h=60&fit=crop"
    },
    {
      name: "CB2",
      type: "Contemporary Pieces",
      logo: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=60&fit=crop"
    },
    {
      name: "Design Within Reach",
      type: "Designer Collections",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=60&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-1 bg-warning rounded-full"></div>
            <span className="font-inter text-sm font-medium text-warning uppercase tracking-wider">
              Recognition
            </span>
            <div className="w-12 h-1 bg-warning rounded-full"></div>
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary">
            Awards & Recognition
          </h2>
          <p className="font-inter text-lg text-muted max-w-3xl mx-auto leading-relaxed">
            Our commitment to design excellence has been recognized by leading industry organizations and featured in prestigious publications worldwide.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {awards.map((award) => (
            <div
              key={award.id}
              className="group bg-surface rounded-2xl shadow-elevation border border-border/20 overflow-hidden hover:shadow-lg transition-all duration-500"
            >
              {/* Award Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={award.image}
                  alt={`${award.title} award ceremony`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay the provided image visually for Interior Design Hall of Fame only, do not change logic */}
                {award.title === "Interior Design Hall of Fame" && (
                  <img src="/assets/Interior Design Hall of Fame.jpg" alt="Interior Design Hall of Fame" className="absolute inset-0 w-full h-full object-cover" />
                )}
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-warning/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Icon name={award.icon} size={20} className="text-warning-foreground" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="font-inter text-sm font-medium text-white bg-warning/90 px-3 py-1 rounded-full backdrop-blur-sm">
                    {award.year}
                  </span>
                </div>
              </div>

              {/* Award Content */}
              <div className="p-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                      {award.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="font-inter text-sm font-medium text-warning">
                        {award.organization}
                      </p>
                      <span className="font-inter text-xs text-muted bg-muted/10 px-2 py-1 rounded-full">
                        {award.category}
                      </span>
                    </div>
                  </div>
                  
                  <p className="font-inter text-sm text-muted leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Media Features */}
        <div className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h3 className="font-playfair text-3xl font-bold text-primary">Media Features</h3>
            <p className="font-inter text-muted max-w-2xl mx-auto">
              Our work and design philosophy have been featured in leading design publications and industry media.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaFeatures.map((feature) => (
              <div
                key={feature.id}
                className="group bg-surface rounded-xl shadow-elevation border border-border/20 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={`${feature.publication} feature`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                </div>
                
                <div className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-inter text-xs font-medium text-accent">
                        {feature.publication}
                      </span>
                      <span className="font-inter text-xs text-muted bg-muted/10 px-2 py-1 rounded-full">
                        {feature.type}
                      </span>
                    </div>
                    <h4 className="font-inter text-sm font-semibold text-primary leading-tight">
                      {feature.title}
                    </h4>
                    <p className="font-inter text-xs text-muted">{feature.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Partnerships */}
        <div className="bg-surface rounded-2xl p-8 shadow-elevation border border-border/20">
          <div className="text-center space-y-4 mb-8">
            <h3 className="font-playfair text-2xl font-bold text-primary">Professional Partnerships</h3>
            <p className="font-inter text-muted">
              Collaborating with industry-leading brands to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {partnerships.map((partner, index) => (
              <div
                key={index}
                className="group text-center space-y-3 p-4 rounded-lg hover:bg-accent/5 transition-colors duration-300"
              >
                <div className="relative w-20 h-12 mx-auto overflow-hidden rounded-lg bg-muted/10">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} partnership logo`}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
                <div>
                  <h4 className="font-inter text-sm font-semibold text-primary">{partner.name}</h4>
                  <p className="font-inter text-xs text-muted">{partner.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsRecognition;