import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PortfolioCard from './components/PortfolioCard';
import CategoryFilter from './components/CategoryFilter';
import ProjectModal from './components/ProjectModal';
import CraftStories from './components/CraftStories';
import SimilarVisions from './components/SimilarVisions';

const AestheticDesignPortfolioShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    roomType: 'all',
    budget: 'all',
    timeline: 'all',
    complexity: 'all'
  });
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All Projects', icon: 'Grid' },
    { id: 'contemporary-minimalism', name: 'Contemporary Minimalism', icon: 'Minus' },
    { id: 'cultural-fusion', name: 'Cultural Fusion', icon: 'Globe' },
    { id: 'luxury-maximalism', name: 'Luxury Maximalism', icon: 'Crown' },
    { id: 'sustainable-elegance', name: 'Sustainable Elegance', icon: 'Leaf' }
  ];

  const portfolioProjects = [
    {
      id: 1,
      title: "Serene Urban Sanctuary",
      subtitle: "Where Minimalism Meets Mindfulness",
      category: "contemporary-minimalism",
      location: "Bangalore, Karnataka",
      roomType: "living-room",
      budget: "$50K - $100K",
      timeline: "8 weeks",
      complexity: "medium",
      heroImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=800&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&sat=0.5",
      afterImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&sat=1.3&con=1.2",
      detailImages: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&sat=1.2",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&con=1.1"
      ],
      visionStatement: "To create a tranquil retreat that promotes mindful living while celebrating the beauty of simplicity and natural light.",
      designNarrative: `This contemporary minimalist sanctuary transforms a cluttered urban apartment into a serene haven of tranquility. Our design philosophy centered on the Japanese concept of 'Ma' - the purposeful use of space and the beauty found in emptiness.\n\nEvery element was carefully curated to serve both functional and aesthetic purposes. The neutral palette of warm whites, soft grays, and natural wood tones creates a calming atmosphere that promotes mental clarity and emotional well-being.\n\nCustom-designed storage solutions maintain the clean aesthetic while providing practical organization. Floor-to-ceiling windows flood the space with natural light, creating ever-changing patterns throughout the day that serve as living art.`,
      craftStory: {
        challenge: "Transform a cramped, cluttered apartment into a serene sanctuary without sacrificing functionality",
        innovation: "Developed a modular furniture system that adapts to different daily activities while maintaining visual simplicity",
        technique: "Hand-selected each material for its tactile qualities and ability to age gracefully with daily use"
      },
      hotspots: [
        {
          x: 30,
          y: 40,
          title: "Custom Meditation Nook",
          description: "Handcrafted walnut platform with integrated storage for meditation accessories",
          materials: "Sustainable walnut, organic cotton cushions, bamboo accessories"
        },
        {
          x: 70,
          y: 25,
          title: "Floating Entertainment System",
          description: "Minimalist media console that appears to float, concealing all cables and electronics",
          materials: "White oak veneer, brushed steel supports, hidden LED ambient lighting"
        }
      ],
      clientTestimonial: {
        name: "Priya Sharma",
        role: "Tech Executive",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        quote: "MANAGOODU transformed not just our space, but our entire lifestyle. The minimalist design has brought such peace and clarity to our daily routines. Every morning feels like a fresh start in this beautiful sanctuary.",
        rating: 5
      },
      tags: ["Minimalism", "Wellness", "Natural Light", "Custom Storage"]
    },
    {
      id: 2,
      title: "Heritage Harmony",
      subtitle: "Bridging Traditions with Contemporary Living",
      category: "cultural-fusion",
      location: "Kochi, Kerala",
      roomType: "entire-home",
      budget: "$150K - $200K",
      timeline: "16 weeks",
      complexity: "high",
      heroImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=800&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&sat=0.5",
      afterImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&sat=1.4&con=1.3",
      detailImages: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&sat=1.3",
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&con=1.2"
      ],
      visionStatement: "To honor ancestral traditions while creating spaces that celebrate contemporary Indian family life and global connectivity.",
      designNarrative: `This cultural fusion masterpiece weaves together the rich textile traditions of Kerala with contemporary functionality. The design celebrates the client's multicultural heritage through carefully curated artifacts, colors, and patterns that tell their family's story.\n\nTraditional Kerala architecture elements like wooden screens and brass accents are reimagined in contemporary contexts. Rich jewel tones inspired by traditional saris create vibrant focal points against a backdrop of warm neutrals.\n\nHandcrafted elements by local artisans are seamlessly integrated with modern conveniences, creating a home that honors the past while embracing the future.`,
      craftStory: {
        challenge: "Balance traditional Kerala design elements with modern family lifestyle needs while honoring cultural authenticity",
        innovation: "Collaborated with local craftsmen to create contemporary interpretations of traditional woodworking techniques",
        technique: "Sourced antique brass fittings and hand-woven textiles directly from heritage craftsmen across Kerala"
      },
      hotspots: [
        {
          x: 25,
          y: 35,
          title: "Heritage Courtyard",
          description: "Traditional Kerala-style internal courtyard adapted for modern climate control",
          materials: "Reclaimed teak, traditional lime plaster, hand-forged brass fixtures"
        },
        {
          x: 65,
          y: 50,
          title: "Spice Garden Kitchen",
          description: "Modern kitchen design inspired by traditional spice trading heritage",
          materials: "Kerala granite, copper backsplash, traditional clay storage vessels"
        }
      ],
      clientTestimonial: {
        name: "Arjun Nair",
        role: "Cultural Historian",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        quote: "MANAGOODU understood our vision to create a space that honors our heritage while serving our modern family's needs. Every detail reflects our cultural values while providing contemporary comfort. Our children are growing up connected to their roots.",
        rating: 5
      },
      tags: ["Cultural Heritage", "Traditional Crafts", "Family Living", "Local Artisans"]
    },
    {
      id: 3,
      title: "Opulent Retreat",
      subtitle: "Where Luxury Knows No Bounds",
      category: "luxury-maximalism",
      location: "Mumbai, Maharashtra",
      roomType: "master-suite",
      budget: "$200K+",
      timeline: "20 weeks",
      complexity: "high",
      heroImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1200&h=800&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&sat=0.5",
      afterImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&sat=1.3&con=1.2",
      detailImages: [
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&sat=1.2",
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&con=1.1"
      ],
      visionStatement: "To create an unparalleled luxury experience that celebrates craftsmanship, indulgence, and the art of living beautifully.",
      designNarrative: `This luxury maximalist retreat pushes the boundaries of opulence and sophistication. Every surface, texture, and detail has been meticulously crafted to create an immersive luxury experience that rivals the world's finest hotels.\n\nRare materials sourced from around the globe - Italian marble, French silk, Murano glass, and precious metals - come together in perfect harmony. Custom millwork and hand-painted details create one-of-a-kind elements that cannot be replicated.\n\nAdvanced home automation and wellness technologies are seamlessly integrated into the lavish design, ensuring that modern convenience enhances rather than detracts from the luxurious atmosphere.`,
      craftStory: {
        challenge: "Create a maximalist space that feels curated and sophisticated rather than overwhelming or gaudy",
        innovation: "Developed custom layering techniques for multiple luxury materials that create depth and visual interest",
        technique: "Collaborated with master craftsmen from Italy, France, and India to create bespoke furnishings and architectural details"
      },
      hotspots: [
        {
          x: 40,
          y: 30,
          title: "Venetian Glass Chandelier",
          description: "One-of-a-kind Murano glass chandelier with 24-karat gold accents",
          materials: "Hand-blown Murano glass, 24k gold leaf, crystal prisms"
        },
        {
          x: 75,
          y: 60,
          title: "Marble Meditation Bath",
          description: "Carved from single block of Calacatta marble with integrated aromatherapy system",
          materials: "Calacatta marble, rose gold fixtures, automated fragrance dispensing"
        }
      ],
      clientTestimonial: {
        name: "Kavita Ambani",
        role: "Art Collector",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        quote: "MANAGOODU created a space that truly reflects our appreciation for luxury and craftsmanship. Every morning feels like waking up in a world-class resort. The attention to detail and quality of materials is extraordinary.",
        rating: 5
      },
      tags: ["Luxury Materials", "Custom Craftsmanship", "Maximalist Design", "Wellness Technology"]
    },
    {
      id: 4,
      title: "Eco-Luxe Haven",
      subtitle: "Sustainable Living in Sophisticated Style",
      category: "sustainable-elegance",
      location: "Bangalore, Karnataka",
      roomType: "office",
      budget: "$75K - $125K",
      timeline: "12 weeks",
      complexity: "medium",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&sat=0.5",
      afterImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&sat=1.3&con=1.1",
      detailImages: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&sat=1.2",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&con=1.2"
      ],
      visionStatement: "To demonstrate that environmental responsibility and luxury can coexist, creating a workspace that nurtures both productivity and planetary health.",
      designNarrative: `This sustainable elegance office space redefines what it means to work in harmony with nature. Every material choice was guided by environmental impact assessments, yet no compromise was made on aesthetic beauty or functional excellence.\n\nReclaimed teak from century-old buildings provides warmth and character, while living walls purify the air and provide biophilic benefits. Solar panels and rainwater harvesting systems are elegantly integrated into the design.\n\nLocally sourced materials and traditional Indian craft techniques reduce carbon footprint while supporting local artisan communities.`,
      craftStory: {
        challenge: "Create a luxury office environment using only sustainable materials and processes without compromising on aesthetics",
        innovation: "Developed new techniques for treating reclaimed wood with natural, non-toxic finishes that enhance durability",
        technique: "Partnered with local NGOs to source materials and employ traditional craftspeople in modern applications"
      },
      hotspots: [
        {
          x: 35,
          y: 45,
          title: "Living Wall Ecosystem",
          description: "Integrated plant wall with automated irrigation and air purification monitoring",
          materials: "Recycled steel framework, organic growing medium, native plant species"
        },
        {
          x: 60,
          y: 25,
          title: "Reclaimed Teak Conference Table",
          description: "Century-old teak repurposed into contemporary conference table with wireless charging",
          materials: "Reclaimed teak, natural oil finish, integrated wireless charging technology"
        }
      ],
      clientTestimonial: {
        name: "Dr. Meera Krishnan",
        role: "Environmental Consultant",
        avatar: "https://randomuser.me/api/portraits/women/41.jpg",
        quote: "MANAGOODU proved that sustainable design doesn't mean sacrificing beauty or functionality. Our office is now a showcase for clients of how businesses can operate responsibly while maintaining the highest standards of design excellence.",
        rating: 5
      },
      tags: ["Sustainable Materials", "Biophilic Design", "Local Crafts", "Environmental Innovation"]
    }
  ];

  const filteredProjects = useMemo(() => {
    return portfolioProjects.filter(project => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesRoomType = filters.roomType === 'all' || project.roomType === filters.roomType;
      const matchesBudget = filters.budget === 'all' || project.budget === filters.budget;
      const matchesTimeline = filters.timeline === 'all' || project.timeline === filters.timeline;
      const matchesComplexity = filters.complexity === 'all' || project.complexity === filters.complexity;
      
      return matchesCategory && matchesRoomType && matchesBudget && matchesTimeline && matchesComplexity;
    });
  }, [selectedCategory, filters]);

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="w-20 h-20 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted font-inter"
          >
            Curating aesthetic experiences...
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Aesthetic Design Portfolio Showcase - MANAGOODU | YOUR VISION, OUR CRAFT</title>
        <meta name="description" content="Explore MANAGOODU's sophisticated portfolio of aesthetic design projects. Museum-quality presentations of contemporary minimalism, cultural fusion, luxury maximalism, and sustainable elegance." />
        <meta name="keywords" content="aesthetic design portfolio, luxury interiors, contemporary minimalism, cultural fusion, sustainable elegance, MANAGOODU" />
        <meta property="og:title" content="Aesthetic Design Portfolio Showcase - MANAGOODU" />
        <meta property="og:description" content="Discover extraordinary living spaces crafted by MANAGOODU. Immersive storytelling through sophisticated aesthetic design." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="pt-32 pb-20 px-6 lg:px-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-cta/5" />
          
          <div className="max-w-7xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center justify-center mb-6">
                <img 
                  src="/assets/images/qaaaa.png" 
                  alt="MANAGOODU Logo" 
                  className="w-16 h-16 object-contain mr-4"
                />
                <div className="text-left">
                  <h1 className="font-playfair text-5xl md:text-7xl font-bold text-foreground">
                    MANAGOODU
                  </h1>
                  <p className="font-inter text-sm text-accent uppercase tracking-wider">
                    YOUR VISION, OUR CRAFT
                  </p>
                </div>
              </div>
              
              <h2 className="font-playfair text-3xl md:text-5xl font-semibold text-foreground mb-8">
                Aesthetic Design Portfolio
                <span className="block text-accent mt-2">Showcase</span>
              </h2>
              
              <p className="text-xl text-muted max-w-4xl mx-auto mb-10 leading-relaxed">
                A museum-quality presentation of extraordinary living spaces through sophisticated aesthetic design 
                and immersive storytelling. Each project reveals the artistry behind transforming vision into craft.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
                  onClick={() => window.location.href = '/consultation-booking-system'}
                >
                  Begin Your Journey
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Eye"
                  iconPosition="left"
                  className="border-accent text-accent hover:bg-accent/10"
                >
                  Explore Craft Stories
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          filters={filters}
          onFilterChange={setFilters}
          projectCount={filteredProjects.length}
        />

        {/* Portfolio Grid */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key="portfolio-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                {filteredProjects.map((project, index) => (
                  <PortfolioCard
                    key={project.id}
                    project={project}
                    onSelect={handleProjectSelect}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="no-projects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="text-center py-20"
              >
                <Icon name="Search" size={72} className="text-muted mx-auto mb-6" />
                <h3 className="font-playfair text-3xl font-semibold text-foreground mb-4">
                  No Projects Found
                </h3>
                <p className="text-muted text-lg mb-8 max-w-md mx-auto">
                  Adjust your filters to discover more aesthetic design experiences.
                </p>
                <Button
                  variant="outline"
                  iconName="RotateCcw"
                  iconPosition="left"
                  onClick={() => {
                    setSelectedCategory('all');
                    setFilters({
                      roomType: 'all',
                      budget: 'all',
                      timeline: 'all',
                      complexity: 'all'
                    });
                  }}
                >
                  Reset Filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Craft Stories Section */}
        <CraftStories projects={portfolioProjects} />

        {/* Similar Visions */}
        {selectedProject && (
          <SimilarVisions
            projects={portfolioProjects}
            currentProject={selectedProject}
            onProjectSelect={handleProjectSelect}
          />
        )}

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-accent/10 to-cta/10 py-20 px-6 lg:px-8"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Craft Your Vision?
            </h2>
            <p className="text-xl text-muted mb-10 leading-relaxed">
              Join the discerning clients who have experienced the MANAGOODU difference. 
              Let us transform your space into an extraordinary living experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-accent hover:bg-cta text-accent-foreground shadow-elevation"
                onClick={() => window.location.href = '/consultation-booking-system'}
              >
                Book Consultation
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="MapPin"
                iconPosition="left"
                className="border-accent text-accent hover:bg-accent/10"
                onClick={() => window.location.href = '/comprehensive-locations-hub'}
              >
                Explore Locations
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
};

export default AestheticDesignPortfolioShowcase;