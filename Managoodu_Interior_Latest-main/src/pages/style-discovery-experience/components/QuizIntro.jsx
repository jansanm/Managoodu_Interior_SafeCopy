import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const QuizIntro = ({ onStartQuiz }) => {
  const benefits = [
    {
      icon: "Palette",
      title: "Discover Your Style",
      description: "Uncover your unique design preferences through curated visual selections"
    },
    {
      icon: "Users",
      title: "Designer Matching",
      description: "Get matched with HitsPerfect designers whose expertise aligns with your taste"
    },
    {
      icon: "Home",
      title: "Personalized Recommendations",
      description: "Receive tailored project suggestions and design inspiration"
    },
    {
      icon: "Download",
      title: "Custom Style Guide",
      description: "Download a personalized design guide with your color palette and preferences"
    }
  ];

  const sampleImages = [
    "/assets/images/style previw 1.jpg", // Style Preview 1 (updated)
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400", // Style Preview 2 (unchanged)
    "/assets/images/style preview 2.jpg" // Style Preview 3 (updated)
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
          <Icon name="Sparkles" size={20} className="text-accent" />
          <span className="text-accent font-medium">AI-Powered Style Discovery</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-playfair font-semibold text-foreground mb-6">
          Discover Your Perfect
          <span className="text-accent block">Design Style</span>
        </h1>
        
        <p className="text-xl text-muted max-w-3xl mx-auto mb-8">
          Take our interactive style quiz to uncover your unique design preferences and get matched with the perfect HitsPerfect designer for your transformation journey.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            variant="default"
            size="lg"
            iconName="Play"
            iconPosition="left"
            onClick={onStartQuiz}
            className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
          >
            Start Style Discovery
          </Button>
          <Button
            variant="outline"
            size="lg"
            iconName="Clock"
            iconPosition="left"
            className="border-accent/20 text-accent hover:bg-accent/10"
          >
            Takes 3-5 Minutes
          </Button>
        </div>
      </div>

      {/* Sample Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {sampleImages.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden"
          >
            <Image
              src={image}
              alt={`Style inspiration ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="font-medium">Style Preview {index + 1}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="group p-6 bg-surface rounded-xl border border-border hover:shadow-elevation transition-all duration-300"
          >
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
              <Icon name={benefit.icon} size={24} className="text-accent" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {benefit.title}
            </h3>
            <p className="text-muted text-sm">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-surface rounded-2xl p-8 border border-border">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-playfair font-semibold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Our intelligent quiz analyzes your preferences to create a comprehensive style profile
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-accent">1</span>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              Visual Preferences
            </h3>
            <p className="text-muted text-sm">
              Choose from curated color palettes, textures, and room layouts that resonate with you
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-accent">2</span>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              Lifestyle Analysis
            </h3>
            <p className="text-muted text-sm">
              Tell us about your daily routines, entertaining style, and space functionality needs
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-accent">3</span>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              Personalized Results
            </h3>
            <p className="text-muted text-sm">
              Receive your style profile, designer match, and curated project recommendations
            </p>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="text-center mt-12">
        <p className="text-muted mb-6">
          Ready to discover your perfect design style?
        </p>
        <Button
          variant="default"
          size="xl"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={onStartQuiz}
          className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
        >
          Begin Your Style Journey
        </Button>
      </div>
    </div>
  );
};

export default QuizIntro;