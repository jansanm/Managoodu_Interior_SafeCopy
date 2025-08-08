import React from "react";
import { Routes as RouterRoutes, Route } from "react-router-dom";
// Add your imports here
import ImmersiveHomepage from "./pages/immersive-homepage";
import StyleDiscoveryExperience from "./pages/style-discovery-experience";
import ProjectTransformationsGallery from "./pages/project-transformations-gallery";
import InteractiveDesignServicesHub from "./pages/interactive-design-services-hub";
import AboutDesignPhilosophy from "./pages/about-design-philosophy";
import ConsultationBookingSystem from "./pages/consultation-booking-system";
import ComprehensiveLocationsHub from "./pages/comprehensive-locations-hub";
import ManagooduBrandExperienceCenter from "./pages/managoodu-brand-experience-center";
import AestheticDesignPortfolioShowcase from "./pages/aesthetic-design-portfolio-showcase";
import NotFound from "./pages/NotFound";

const Routes = () => {
  return (
    <RouterRoutes>
      {/* Define your routes here */}
      <Route path="/" element={<ImmersiveHomepage />} />
      <Route path="/style-discovery-experience" element={<StyleDiscoveryExperience />} />
      <Route path="/project-transformations-gallery" element={<ProjectTransformationsGallery />} />
      <Route path="/interactive-design-services-hub" element={<InteractiveDesignServicesHub />} />
      <Route path="/immersive-homepage" element={<ImmersiveHomepage />} />
      <Route path="/about-design-philosophy" element={<AboutDesignPhilosophy />} />
      <Route path="/consultation-booking-system" element={<ConsultationBookingSystem />} />
      <Route path="/comprehensive-locations-hub" element={<ComprehensiveLocationsHub />} />
      <Route path="/managoodu-brand-experience-center" element={<ManagooduBrandExperienceCenter />} />
      <Route path="/aesthetic-design-portfolio-showcase" element={<AestheticDesignPortfolioShowcase />} />
      <Route path="*" element={<NotFound />} />
    </RouterRoutes>
  );
};

export default Routes;