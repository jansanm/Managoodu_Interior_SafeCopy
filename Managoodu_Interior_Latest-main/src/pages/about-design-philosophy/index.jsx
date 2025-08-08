import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FounderStory from './components/FounderStory';
import DesignMethodology from './components/DesignMethodology';
import TeamEcosystem from './components/TeamEcosystem';
import AwardsRecognition from './components/AwardsRecognition';
import ClientTestimonials from './components/ClientTestimonials';
import EvolvingRelationships from './components/EvolvingRelationships';

const AboutDesignPhilosophy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-amber-50">
      <Helmet>
        <title>About & Design Philosophy | HitsPerfect Interiors - Where Vision Meets Reality</title>
        <meta 
          name="description" 
          content="Discover HitsPerfect Interiors' design philosophy and meet our award-winning team. Learn about our proven methodology, industry recognition, and commitment to creating spaces that evolve with your life." 
        />
        <meta name="keywords" content="interior design philosophy, luxury design team, design methodology, award-winning designers, HitsPerfect Interiors" />
        <meta property="og:title" content="About & Design Philosophy | HitsPerfect Interiors" />
        <meta property="og:description" content="Meet the passionate team behind HitsPerfect Interiors and discover our philosophy that living spaces are emotional canvases reflecting personal identity." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about-design-philosophy" />
      </Helmet>

      <Header />
      
      <main className="relative">
        <HeroSection />
        <FounderStory />
        <DesignMethodology />
        <TeamEcosystem />
        <AwardsRecognition />
        <ClientTestimonials />
        <EvolvingRelationships />
      </main>
    </div>
  );
};

export default AboutDesignPhilosophy;