import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from "../../components/ui/Header";
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectCard from './components/ProjectCard';
import FilterBar from './components/FilterBar';
import QuoteModal from './components/QuoteModal';

// Import Kitchen Images
import Kitchen1 from './Managoodu-Gallery-Images/Kitchen/Kitchen_1.jpg';
import Kitchen2 from './Managoodu-Gallery-Images/Kitchen/Kitchen_2.jpg';
import Kitchen3 from './Managoodu-Gallery-Images/Kitchen/Kitchen_3.jpg';
import Kitchen4 from './Managoodu-Gallery-Images/Kitchen/Kitchen_4.jpg';
import Kitchen5 from './Managoodu-Gallery-Images/Kitchen/Kitchen_5.jpg';
import Kitchen6 from './Managoodu-Gallery-Images/Kitchen/Kitchen_6.jpg';
import Kitchen7 from './Managoodu-Gallery-Images/Kitchen/Kitchen_7.jpg';
import Kitchen8 from './Managoodu-Gallery-Images/Kitchen/Kitchen_8.jpg';
import Kitchen9 from './Managoodu-Gallery-Images/Kitchen/Kitchen_9.jpg';
import Kitchen10 from './Managoodu-Gallery-Images/Kitchen/Kitchen_10.jpg';
import Kitchen11 from './Managoodu-Gallery-Images/Kitchen/Kitchen_11.jpg';
import Kitchen12 from './Managoodu-Gallery-Images/Kitchen/Kitchen_12.jpg';

// Import Balcony Images
import Balcony1 from './Managoodu-Gallery-Images/Balcony/Balcony_1.jpg';
import Balcony2 from './Managoodu-Gallery-Images/Balcony/Balcony_2.jpg';
import Balcony3 from './Managoodu-Gallery-Images/Balcony/Balcony_3.jpg';
import Balcony4 from './Managoodu-Gallery-Images/Balcony/Balcony_4.jpg';
import Balcony5 from './Managoodu-Gallery-Images/Balcony/Balcony_5.jpg';
import Balcony6 from './Managoodu-Gallery-Images/Balcony/Balcony_6.jpg';
import Balcony7 from './Managoodu-Gallery-Images/Balcony/Balcony_7.jpg';
import Balcony8 from './Managoodu-Gallery-Images/Balcony/Balcony_8.jpg';
import Balcony9 from './Managoodu-Gallery-Images/Balcony/Balcony_9.jpg';
import Balcony10 from './Managoodu-Gallery-Images/Balcony/Balcony_10.jpg';
import Balcony11 from './Managoodu-Gallery-Images/Balcony/Balcony_11.jpg';
import Balcony12 from './Managoodu-Gallery-Images/Balcony/Balcony_12.jpg';

// Import Bathroom Images
import Bathroom1 from './Managoodu-Gallery-Images/Bathroom/Bathroom_1.jpg';
import Bathroom2 from './Managoodu-Gallery-Images/Bathroom/Bathroom_2.jpg';
import Bathroom3 from './Managoodu-Gallery-Images/Bathroom/Bathroom_3.jpg';
import Bathroom4 from './Managoodu-Gallery-Images/Bathroom/Bathroom_4.jpg';
import Bathroom5 from './Managoodu-Gallery-Images/Bathroom/Bathroom_5.jpg';
import Bathroom6 from './Managoodu-Gallery-Images/Bathroom/Bathroom_6.jpg';
import Bathroom7 from './Managoodu-Gallery-Images/Bathroom/Bathroom_7.jpg';
import Bathroom8 from './Managoodu-Gallery-Images/Bathroom/Bathroom_8.jpg';
import Bathroom9 from './Managoodu-Gallery-Images/Bathroom/Bathroom_9.jpg';
import Bathroom10 from './Managoodu-Gallery-Images/Bathroom/Bathroom_10.jpg';
import Bathroom11 from './Managoodu-Gallery-Images/Bathroom/Bathroom_11.jpg';
import Bathroom12 from './Managoodu-Gallery-Images/Bathroom/Bathroom_12.jpg';

// Import Bedroom Images
import Bedroom1 from './Managoodu-Gallery-Images/Bedroom/Bedroom_1.jpg';
import Bedroom2 from './Managoodu-Gallery-Images/Bedroom/Bedroom_2.jpg';
import Bedroom3 from './Managoodu-Gallery-Images/Bedroom/Bedroom_3.jpg';
import Bedroom4 from './Managoodu-Gallery-Images/Bedroom/Bedroom_4.jpg';
import Bedroom5 from './Managoodu-Gallery-Images/Bedroom/Bedroom_5.jpg';
import Bedroom6 from './Managoodu-Gallery-Images/Bedroom/Bedroom_6.jpg';
import Bedroom7 from './Managoodu-Gallery-Images/Bedroom/Bedroom_7.jpg';
import Bedroom8 from './Managoodu-Gallery-Images/Bedroom/Bedroom_8.jpg';
import Bedroom9 from './Managoodu-Gallery-Images/Bedroom/Bedroom_9.jpg';
import Bedroom10 from './Managoodu-Gallery-Images/Bedroom/Bedroom_10.jpg';
import Bedroom11 from './Managoodu-Gallery-Images/Bedroom/Bedroom_11.jpg';
import Bedroom12 from './Managoodu-Gallery-Images/Bedroom/Bedroom_12.jpg';

// Import Dining Images
import Dining1 from './Managoodu-Gallery-Images/Dining/Dining_1.jpg';
import Dining2 from './Managoodu-Gallery-Images/Dining/Dining_2.jpg';
import Dining3 from './Managoodu-Gallery-Images/Dining/Dining_3.jpg';
import Dining4 from './Managoodu-Gallery-Images/Dining/Dining_4.jpg';
import Dining5 from './Managoodu-Gallery-Images/Dining/Dining_5.jpg';
import Dining6 from './Managoodu-Gallery-Images/Dining/Dining_6.jpg';
import Dining7 from './Managoodu-Gallery-Images/Dining/Dining_7.jpg';
import Dining8 from './Managoodu-Gallery-Images/Dining/Dining_8.jpg';
import Dining9 from './Managoodu-Gallery-Images/Dining/Dining_9.jpg';
import Dining10 from './Managoodu-Gallery-Images/Dining/Dining_10.jpg';
import Dining11 from './Managoodu-Gallery-Images/Dining/Dining_11.jpg';
import Dining12 from './Managoodu-Gallery-Images/Dining/Dining_12.jpg';

// Import Interior Images
import Interior1 from './Managoodu-Gallery-Images/Interior/Interior_1.jpg';
import Interior2 from './Managoodu-Gallery-Images/Interior/Interior_2.jpg';
import Interior3 from './Managoodu-Gallery-Images/Interior/Interior_3.jpg';
import Interior4 from './Managoodu-Gallery-Images/Interior/Interior_4.jpg';
import Interior5 from './Managoodu-Gallery-Images/Interior/Interior_5.jpg';
import Interior6 from './Managoodu-Gallery-Images/Interior/Interior_6.jpg';
import Interior7 from './Managoodu-Gallery-Images/Interior/Interior_7.jpg';
import Interior8 from './Managoodu-Gallery-Images/Interior/Interior_8.jpg';
import Interior9 from './Managoodu-Gallery-Images/Interior/Interior_9.jpg';
import Interior10 from './Managoodu-Gallery-Images/Interior/Interior_13.jpg';
import Interior11 from './Managoodu-Gallery-Images/Interior/Interior_14.jpg';
import Interior12 from './Managoodu-Gallery-Images/Interior/Interior_15.jpg';

// Import Kids Room Images
import Kids1 from './Managoodu-Gallery-Images/Kids/Kids_1.jpg';
import Kids2 from './Managoodu-Gallery-Images/Kids/Kids_2.jpg';
import Kids3 from './Managoodu-Gallery-Images/Kids/Kids_3.jpg';
import Kids4 from './Managoodu-Gallery-Images/Kids/Kids_4.jpg';
import Kids5 from './Managoodu-Gallery-Images/Kids/Kids_5.jpg';
import Kids6 from './Managoodu-Gallery-Images/Kids/Kids_6.jpg';
import Kids7 from './Managoodu-Gallery-Images/Kids/Kids_7.jpg';
import Kids8 from './Managoodu-Gallery-Images/Kids/Kids_8.jpg';
import Kids9 from './Managoodu-Gallery-Images/Kids/Kids_9.jpg';
import Kids10 from './Managoodu-Gallery-Images/Kids/Kids_10.jpg';
import Kids11 from './Managoodu-Gallery-Images/Kids/Kids_11.jpg';
import Kids12 from './Managoodu-Gallery-Images/Kids/Kids_12.jpg';

// Import Office Interior Images
import Office1 from './Managoodu-Gallery-Images/Office/Office_1.jpg';
import Office2 from './Managoodu-Gallery-Images/Office/Office_2.jpg';
import Office3 from './Managoodu-Gallery-Images/Office/Office_3.jpg';
import Office4 from './Managoodu-Gallery-Images/Office/Office_4.jpg';
import Office5 from './Managoodu-Gallery-Images/Office/Office_5.jpg';
import Office6 from './Managoodu-Gallery-Images/Office/Office_6.jpg';
import Office7 from './Managoodu-Gallery-Images/Office/Office_7.jpg';
import Office8 from './Managoodu-Gallery-Images/Office/Office_8.jpg';
import Office9 from './Managoodu-Gallery-Images/Office/Office_9.jpg';
import Office10 from './Managoodu-Gallery-Images/Office/Office_10.jpg';
import Office11 from './Managoodu-Gallery-Images/Office/Office_11.jpg';
import Office12 from './Managoodu-Gallery-Images/Office/Office_12.jpg';

// Import Living Room Images
import Living1 from './Managoodu-Gallery-Images/living room/living_1.jpg';
import Living2 from './Managoodu-Gallery-Images/living room/living_2.jpg';
import Living3 from './Managoodu-Gallery-Images/living room/living_3.jpg';
import Living4 from './Managoodu-Gallery-Images/living room/living_4.jpg';
import Living5 from './Managoodu-Gallery-Images/living room/living_5.jpg';
import Living6 from './Managoodu-Gallery-Images/living room/living_6.jpg';
import Living7 from './Managoodu-Gallery-Images/living room/living_7.jpg';
import Living8 from './Managoodu-Gallery-Images/living room/living_8.jpg';
import Living9 from './Managoodu-Gallery-Images/living room/living_9.jpg';
import Living10 from './Managoodu-Gallery-Images/living room/living_10.jpg';
import Living11 from './Managoodu-Gallery-Images/living room/living_11.jpg';
import Living12 from './Managoodu-Gallery-Images/living room/living_12.jpg';

// Import Study Room Images
import Study1 from './Managoodu-Gallery-Images/Study/Study_1.jpg';
import Study2 from './Managoodu-Gallery-Images/Study/Study_2.jpg';
import Study3 from './Managoodu-Gallery-Images/Study/Study_3.jpg';
import Study4 from './Managoodu-Gallery-Images/Study/Study_4.jpg';
import Study5 from './Managoodu-Gallery-Images/Study/Study_5.jpg';
import Study6 from './Managoodu-Gallery-Images/Study/Study_6.jpg';
import Study7 from './Managoodu-Gallery-Images/Study/Study_7.jpg';
import Study8 from './Managoodu-Gallery-Images/Study/Study_8.jpg';
import Study9 from './Managoodu-Gallery-Images/Study/Study_9.jpg';
import Study10 from './Managoodu-Gallery-Images/Study/Study_10.jpg';
import Study11 from './Managoodu-Gallery-Images/Study/Study_11.jpg';
import Study12 from './Managoodu-Gallery-Images/Study/Study_12.jpg';

// Import TV Unit Images
import Tv1 from './Managoodu-Gallery-Images/Tv/Tv_1.jpg';
import Tv2 from './Managoodu-Gallery-Images/Tv/Tv_2.jpg';
import Tv3 from './Managoodu-Gallery-Images/Tv/Tv_3.jpg';
import Tv4 from './Managoodu-Gallery-Images/Tv/Tv_4.jpg';
import Tv5 from './Managoodu-Gallery-Images/Tv/Tv_5.jpg';
import Tv6 from './Managoodu-Gallery-Images/Tv/Tv_6.jpg';
import Tv7 from './Managoodu-Gallery-Images/Tv/Tv_7.jpg';
import Tv8 from './Managoodu-Gallery-Images/Tv/Tv_8.jpg';
import Tv9 from './Managoodu-Gallery-Images/Tv/Tv_9.jpg';
import Tv10 from './Managoodu-Gallery-Images/Tv/Tv_10.jpg';
import Tv11 from './Managoodu-Gallery-Images/Tv/Tv_11.jpg';
import Tv12 from './Managoodu-Gallery-Images/Tv/Tv_12.jpg';

// Import Wardrobe Images
import Wardrobe1 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_1.jpg';
import Wardrobe2 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_2.jpg';
import Wardrobe3 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_3.jpg';
import Wardrobe4 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_4.jpg';
import Wardrobe5 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_5.jpg';
import Wardrobe6 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_6.jpg';
import Wardrobe7 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_7.jpg';
import Wardrobe8 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_8.jpg';
import Wardrobe9 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_9.jpg';
import Wardrobe10 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_10.jpg';
import Wardrobe11 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_11.jpg';
import Wardrobe12 from './Managoodu-Gallery-Images/Wardrobe/Wardrobe_12.jpg';

const ProjectTransformationsGallery = () => {
  const [filters, setFilters] = useState({
    search: '',
    roomType: 'all',
    style: 'all'
  });
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock project data
  const allProjects = [
    {
      id: 1,
      title: "Modern Minimalist Kitchen Revolution",
      location: "Manhattan, New York",
      roomType: "kitchen",
      styles: ["modern-minimalism", "contemporary"],
      budgetRange: "$100K - $200K",
      duration: "8 weeks",
      area: "450 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&sat=2&con=1.2",
      additionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&sat=1.5",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&con=1.5",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&bright=1.2"
      ],
      description: "Complete transformation of a cramped Manhattan kitchen into a sleek, functional culinary workspace.",
      fullDescription: `This Manhattan kitchen transformation represents the perfect marriage of form and function in a compact urban space. The original layout suffered from poor flow, inadequate storage, and dated finishes that made the space feel cramped and uninspiring.\n\nOur design team reimagined the entire space, creating an open-concept kitchen that seamlessly integrates with the living area while maintaining distinct zones for cooking, prep, and casual dining. The result is a sophisticated culinary workspace that feels twice its actual size.`,
      challenges: [
        "Maximizing storage in limited square footage",
        "Creating seamless flow between kitchen and living areas",
        "Incorporating high-end appliances without overwhelming the space"
      ],
      client: {
        name: "Vikram Rao",
        role: "IT Professional",
        avatar: "https://randomuser.me/api/portraits/men/35.jpg",
        testimonial: "The smart features have revolutionized our cooking experience. Everything is automated and incredibly efficient!"
      }
    },
    {
      id: 16,
      title: "Rustic Farmhouse Kitchen Charm",
      location: "Tirupati, Andhra Pradesh, India",
      roomType: "kitchen",
      styles: ["rustic-farmhouse", "traditional"],
      budgetRange: "₹5L - ₹8L",
      duration: "4 weeks",
      area: "300 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Kitchen4,
      afterImage: Kitchen4,
      additionalImages: [
        Kitchen4
      ],
      description: "Warm and inviting farmhouse-style kitchen with reclaimed wood, vintage fixtures, and traditional cooking spaces.",
      fullDescription: "A charming transformation that brings countryside warmth to urban living with authentic farmhouse elements.",
      challenges: [
        "Sourcing authentic reclaimed materials",
        "Balancing rustic charm with modern convenience",
        "Creating adequate storage in traditional design"
      ],
      client: {
        name: "Lakshmi Devi",
        role: "Homemaker",
        avatar: "https://randomuser.me/api/portraits/women/42.jpg",
        testimonial: "The farmhouse style brings such warmth to our home. It feels like cooking in my grandmother's kitchen!"
      }
    },
    {
      id: 17,
      title: "Luxury Modular Kitchen Excellence",
      location: "Nizamabad, Telangana, India",
      roomType: "kitchen",
      styles: ["luxury-modern", "modular"],
      budgetRange: "₹12L - ₹18L",
      duration: "8 weeks",
      area: "420 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Kitchen5,
      afterImage: Kitchen5,
      additionalImages: [
        Kitchen5
      ],
      description: "Premium modular kitchen with imported fittings, marble countertops, and professional-grade appliances.",
      fullDescription: "An opulent kitchen transformation featuring the finest materials and craftsmanship for discerning homeowners.",
      challenges: [
        "Coordinating imported material delivery",
        "Precision installation of luxury fittings",
        "Maintaining quality standards throughout"
      ],
      client: {
        name: "Arjun Reddy",
        role: "Businessman",
        avatar: "https://randomuser.me/api/portraits/men/40.jpg",
        testimonial: "Exceptional quality and attention to detail. This kitchen exceeds even five-star hotel standards!"
      }
    },
    {
      id: 18,
      title: "Compact Urban Kitchen Solution",
      location: "Vijayawada, Andhra Pradesh, India",
      roomType: "kitchen",
      styles: ["space-saving", "urban-compact"],
      budgetRange: "₹4L - ₹6L",
      duration: "3 weeks",
      area: "180 sq ft",
      teamSize: "2 designers",
      rating: 4,
      beforeImage: Kitchen6,
      afterImage: Kitchen6,
      additionalImages: [
        Kitchen6
      ],
      description: "Ingenious space optimization for small apartments with multi-functional storage and compact appliances.",
      fullDescription: "A clever transformation that maximizes every inch of space while maintaining full kitchen functionality.",
      challenges: [
        "Maximizing storage in minimal space",
        "Selecting appropriate compact appliances",
        "Maintaining workflow efficiency"
      ],
      client: {
        name: "Sneha Patel",
        role: "Software Engineer",
        avatar: "https://randomuser.me/api/portraits/women/26.jpg",
        testimonial: "Amazing how much functionality they packed into such a small space. Every corner is perfectly utilized!"
      }
    },
    {
      id: 19,
      title: "Eco-Friendly Green Kitchen",
      location: "Karimnagar, Telangana, India",
      roomType: "kitchen",
      styles: ["eco-friendly", "sustainable"],
      budgetRange: "₹7L - ₹10L",
      duration: "6 weeks",
      area: "340 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Kitchen7,
      afterImage: Kitchen7,
      additionalImages: [
        Kitchen7
      ],
      description: "Sustainable kitchen design using eco-friendly materials, energy-efficient appliances, and waste reduction systems.",
      fullDescription: "An environmentally conscious kitchen transformation that reduces carbon footprint while maintaining luxury and functionality.",
      challenges: [
        "Sourcing certified sustainable materials",
        "Integrating energy-efficient systems",
        "Balancing eco-friendliness with aesthetics"
      ],
      client: {
        name: "Dr. Ramesh Kumar",
        role: "Environmental Scientist",
        avatar: "https://randomuser.me/api/portraits/men/50.jpg",
        testimonial: "Finally, a kitchen that aligns with our environmental values without compromising on style or functionality!"
      }
    },
    {
      id: 20,
      title: "Open Concept Kitchen Paradise",
      location: "Guntur, Andhra Pradesh, India",
      roomType: "kitchen",
      styles: ["open-concept", "contemporary"],
      budgetRange: "₹9L - ₹13L",
      duration: "7 weeks",
      area: "450 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Kitchen8,
      afterImage: Kitchen8,
      additionalImages: [
        Kitchen8
      ],
      description: "Seamless open-concept design connecting kitchen with living and dining areas for enhanced family interaction.",
      fullDescription: "A transformative design that removes barriers and creates a unified living space perfect for modern family life.",
      challenges: [
        "Creating visual separation without walls",
        "Managing cooking odors in open space",
        "Coordinating design across multiple areas"
      ],
      client: {
        name: "Madhavi Rao",
        role: "Interior Designer",
        avatar: "https://randomuser.me/api/portraits/women/38.jpg",
        testimonial: "The open concept has transformed how our family interacts. Cooking is now a social activity!"
      }
    },
    {
      id: 21,
      title: "Chef's Professional Kitchen Studio",
      location: "Khammam, Telangana, India",
      roomType: "kitchen",
      styles: ["professional", "commercial-grade"],
      budgetRange: "₹15L - ₹22L",
      duration: "10 weeks",
      area: "500 sq ft",
      teamSize: "7 designers",
      rating: 5,
      beforeImage: Kitchen9,
      afterImage: Kitchen9,
      additionalImages: [
        Kitchen9
      ],
      description: "Restaurant-quality kitchen with commercial appliances, multiple prep stations, and professional workflow design.",
      fullDescription: "A culinary professional's dream kitchen featuring commercial-grade equipment and optimized workflow for serious cooking.",
      challenges: [
        "Installing commercial-grade ventilation",
        "Meeting health and safety regulations",
        "Optimizing workflow for efficiency"
      ],
      client: {
        name: "Chef Suresh Babu",
        role: "Professional Chef",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        testimonial: "This kitchen rivals any professional restaurant setup. The workflow and equipment quality are exceptional!"
      }
    },
    {
      id: 22,
      title: "Vintage Retro Kitchen Revival",
      location: "Nellore, Andhra Pradesh, India",
      roomType: "kitchen",
      styles: ["vintage-retro", "mid-century"],
      budgetRange: "₹6L - ₹9L",
      duration: "5 weeks",
      area: "290 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Kitchen10,
      afterImage: Kitchen10,
      additionalImages: [
        Kitchen10
      ],
      description: "Nostalgic mid-century design with vintage appliances, bold colors, and classic patterns for retro enthusiasts.",
      fullDescription: "A delightful journey back in time with authentic vintage elements and modern convenience seamlessly integrated.",
      challenges: [
        "Sourcing authentic vintage fixtures",
        "Updating electrical for vintage appliances",
        "Balancing retro style with modern safety"
      ],
      client: {
        name: "Kavitha Reddy",
        role: "Art Teacher",
        avatar: "https://randomuser.me/api/portraits/women/33.jpg",
        testimonial: "The vintage charm is perfect! It's like stepping into a beautiful time capsule every day."
      }
    },
    {
      id: 23,
      title: "Minimalist Zen Kitchen Sanctuary",
      location: "Adilabad, Telangana, India",
      roomType: "kitchen",
      styles: ["minimalist", "zen-inspired"],
      budgetRange: "₹8L - ₹11L",
      duration: "6 weeks",
      area: "350 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Kitchen11,
      afterImage: Kitchen11,
      additionalImages: [
        Kitchen11
      ],
      description: "Serene minimalist design with clean lines, natural materials, and clutter-free spaces for peaceful cooking.",
      fullDescription: "A tranquil kitchen transformation that promotes mindful cooking and creates a peaceful culinary sanctuary.",
      challenges: [
        "Achieving storage without visible clutter",
        "Selecting materials for calming atmosphere",
        "Maintaining functionality in minimal design"
      ],
      client: {
        name: "Yoga Instructor Anita",
        role: "Wellness Coach",
        avatar: "https://randomuser.me/api/portraits/women/29.jpg",
        testimonial: "The zen atmosphere makes cooking a meditative experience. It's exactly what I needed for my lifestyle!"
      }
    },
    {
      id: 24,
      title: "Family-Friendly Multi-Zone Kitchen",
      location: "Kurnool, Andhra Pradesh, India",
      roomType: "kitchen",
      styles: ["family-friendly", "multi-functional"],
      budgetRange: "₹7L - ₹10L",
      duration: "6 weeks",
      area: "400 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: Kitchen12,
      afterImage: Kitchen12,
      additionalImages: [
        Kitchen12
      ],
      description: "Multi-functional kitchen with dedicated zones for cooking, homework, and family activities with child-safe features.",
      fullDescription: "A thoughtfully designed family kitchen that accommodates cooking, dining, homework, and quality family time.",
      challenges: [
        "Creating safe zones for children",
        "Balancing multiple functional areas",
        "Ensuring easy maintenance and cleaning"
      ],
      client: {
        name: "Ravi & Sita Family",
        role: "Working Parents",
        avatar: "https://randomuser.me/api/portraits/men/37.jpg",
        testimonial: "Perfect for our busy family life! The kids can do homework while we cook, and everything is so organized."
      }
    },
    {
      id: 2,
      title: "Luxury Living Room Sanctuary",
      location: "Beverly Hills, California",
      roomType: "living-room",
      styles: ["luxury-classic", "contemporary"],
      budgetRange: "$200K+",
      duration: "12 weeks",
      area: "800 sq ft",
      teamSize: "7 designers",
      rating: 5,
      beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&sat=1.5&con=1.2",
      additionalImages: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&sat=1.3",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&con=1.3"
      ],
      description: "Elegant transformation of a formal living room into a sophisticated entertainment space.",
      fullDescription: `This Beverly Hills living room transformation elevates luxury living to new heights. The original space, while spacious, lacked personality and failed to take advantage of the stunning city views.\n\nOur design philosophy centered on creating multiple conversation areas while maintaining visual cohesion throughout the expansive room. Custom millwork, curated art pieces, and carefully selected furnishings create a space that feels both grand and intimate.`,
      challenges: [
        "Balancing formal elegance with comfortable functionality",
        "Creating intimate seating areas within a large space",
        "Integrating smart home technology seamlessly",
        "Maximizing natural light and city views"
      ],
      client: {
        name: "Michael Rodriguez",
        role: "Film Producer",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        testimonial: "The team at HitsPerfect created a living space that perfectly reflects our lifestyle. Every detail was thoughtfully considered, from the custom lighting to the art curation. Our guests are always amazed by the transformation."
      }
    },
    {
      id: 3,
      title: "Industrial Chic Office Transformation",
      location: "Brooklyn, New York",
      roomType: "office",
      styles: ["industrial-chic", "contemporary"],
      budgetRange: "$50K - $100K",
      duration: "6 weeks",
      area: "600 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&sat=1.3&con=1.1",
      additionalImages: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&sat=1.2",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&con=1.2"
      ],
      description: "Creative workspace design that inspires productivity and collaboration.",
      fullDescription: `This Brooklyn office transformation showcases how industrial elements can create a warm, inspiring workspace. The original space was a generic office layout that stifled creativity and collaboration.\n\nOur approach embraced the building's industrial heritage while incorporating modern amenities and flexible work zones. Exposed brick, steel accents, and warm wood tones create an environment that energizes the team while maintaining professional sophistication.`,
      challenges: [
        "Balancing open collaboration with private work areas",
        "Incorporating brand identity into the design",
        "Managing acoustics in an open-plan layout",
        "Creating flexible spaces for different work styles"
      ],
      client: {
        name: "Jennifer Park",
        role: "Creative Director",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        testimonial: "Our new office has completely changed how our team works together. The industrial aesthetic perfectly matches our brand, and the flexible spaces allow us to adapt to different project needs. Productivity and morale have never been higher."
      }
    },
    {
      id: 4,
      title: "Scandinavian Bedroom Retreat",
      location: "Seattle, Washington",
      roomType: "bedroom",
      styles: ["scandinavian", "modern-minimalism"],
      budgetRange: "$25K - $50K",
      duration: "4 weeks",
      area: "300 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop&sat=1.2&bright=1.1",
      additionalImages: [
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop&con=1.1",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop&sat=1.1",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop&bright=1.2"
      ],
      description: "Serene bedroom design focused on rest, relaxation, and natural materials.",
      fullDescription: `This Seattle bedroom transformation embodies the essence of Scandinavian design philosophy - simplicity, functionality, and connection to nature. The original space felt cluttered and lacked the peaceful atmosphere essential for quality rest.\n\nOur design approach emphasized natural materials, soft textures, and a calming color palette that promotes relaxation. Every element was carefully chosen to create a sanctuary that supports both physical rest and mental well-being.`,
      challenges: [
        "Maximizing storage without compromising minimalist aesthetic",
        "Creating cozy atmosphere while maintaining clean lines",
        "Incorporating natural light throughout the day",
        "Balancing functionality with serene simplicity"
      ],
      client: {
        name: "David Thompson",
        role: "Software Engineer",
        avatar: "https://randomuser.me/api/portraits/men/34.jpg",
        testimonial: "The bedroom transformation has genuinely improved my sleep quality and overall well-being. The space feels like a peaceful retreat from the busy world outside. The attention to natural materials and lighting creates the perfect environment for rest."
      }
    },
    {
      id: 5,
      title: "Bold Creative Dining Experience",
      location: "Austin, Texas",
      roomType: "dining",
      styles: ["bold-creative", "contemporary"],
      budgetRange: "$50K - $100K",
      duration: "7 weeks",
      area: "400 sq ft",
      teamSize: "5 designers",
      rating: 4,
      beforeImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&sat=1.4&con=1.2",
      additionalImages: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&sat=1.3",
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&con=1.3"
      ],
      description: "Vibrant dining space that celebrates color, texture, and artistic expression.",
      fullDescription: `This Austin dining room transformation celebrates the city's creative spirit through bold design choices and artistic flair. The original space was safe but uninspiring, lacking the personality that makes dining experiences memorable.\n\nOur design embraced color, texture, and unexpected elements to create a dining environment that stimulates conversation and enhances the culinary experience. Custom artwork, dramatic lighting, and carefully curated accessories make every meal feel like a special occasion.`,
      challenges: [
        "Balancing bold elements without overwhelming the space",
        "Creating flexible lighting for different dining occasions",
        "Incorporating local art while maintaining cohesive design",
        "Ensuring comfort alongside visual impact"
      ],
      client: {
        name: "Maria Gonzalez",
        role: "Restaurant Owner",
        avatar: "https://randomuser.me/api/portraits/women/41.jpg",
        testimonial: "Our dining room now reflects our passion for food and hospitality. The bold design choices create an atmosphere that makes every dinner party memorable. Guests always comment on how the space makes them feel energized and inspired."
      }
    },
    {
      id: 6,
      title: "Luxury Bathroom Spa Experience",
      location: "Miami, Florida",
      roomType: "bathroom",
      styles: ["luxury-classic", "contemporary"],
      budgetRange: "$100K - $200K",
      duration: "10 weeks",
      area: "200 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&sat=1.3&con=1.2",
      additionalImages: [
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&bright=1.1",
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&sat=1.2",
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&con=1.1"
      ],
      description: "Resort-style bathroom transformation featuring premium materials and spa-like amenities.",
      fullDescription: `This Miami bathroom transformation creates a private spa experience that rivals the world's finest resorts. The original space was functional but lacked the luxury and relaxation features that turn daily routines into rejuvenating rituals.\n\nOur design philosophy focused on creating multiple zones for different wellness activities while maintaining a cohesive aesthetic that feels both opulent and serene. Premium materials, advanced technology, and thoughtful lighting design combine to create a truly transformative space.`,
      challenges: [
        "Integrating advanced technology seamlessly",
        "Managing humidity and ventilation in luxury finishes",
        "Creating spa-like atmosphere in residential setting",
        "Balancing opulence with daily functionality"
      ],
      client: {
        name: "Robert Kim",
        role: "Investment Banker",
        avatar: "https://randomuser.me/api/portraits/men/38.jpg",
        testimonial: "The bathroom transformation has turned our daily routines into luxury experiences. The attention to detail and quality of materials is exceptional. It truly feels like having a private spa in our home."
      }
    },
    // Balcony Projects (12 cards)
    {
      id: 100,
      title: "Serene Balcony Retreat",
      location: "Hyderabad, Telangana, India",
      roomType: "balcony",
      styles: ["modern", "minimalist"],
      budgetRange: "₹2L - ₹4L",
      duration: "3 weeks",
      area: "120 sq ft",
      teamSize: "2 designers",
      rating: 5,
      beforeImage: Balcony1,
      afterImage: Balcony1,
      additionalImages: [Balcony1],
      description: "Tranquil balcony transformation with cozy seating and lush vertical gardens.",
      fullDescription: "A peaceful urban retreat that maximizes small space with smart storage and comfortable seating.",
      challenges: [
        "Optimizing limited space",
        "Selecting weather-resistant materials",
        "Creating privacy in an urban setting"
      ],
      client: {
        name: "Ananya Reddy",
        role: "Software Engineer",
        avatar: "https://randomuser.me/api/portraits/women/45.jpg",
        testimonial: "My morning coffee on this balcony is now the highlight of my day!"
      }
    },
    {
      id: 101,
      title: "Luxury Sky Garden Balcony",
      location: "Visakhapatnam, Andhra Pradesh, India",
      roomType: "balcony",
      styles: ["luxury", "tropical"],
      budgetRange: "₹5L - ₹8L",
      duration: "4 weeks",
      area: "180 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Balcony2,
      afterImage: Balcony2,
      additionalImages: [Balcony2],
      description: "Elegant balcony with tropical plants and premium outdoor furniture.",
      fullDescription: "A luxurious outdoor living space that brings resort-style living to your home, featuring weather-resistant furniture and lush greenery.",
      challenges: [
        "Selecting plants that thrive in the local climate",
        "Creating a cohesive design with the building's architecture",
        "Ensuring proper drainage and irrigation"
      ],
      client: {
        name: "Rahul Verma",
        role: "Corporate Executive",
        avatar: "https://randomuser.me/api/portraits/men/62.jpg",
        testimonial: "This balcony has become our favorite spot for evening tea and weekend brunches. The design is both beautiful and practical."
      }
    },
    {
      id: 102,
      title: "Modern Minimalist Balcony",
      location: "Gachibowli, Hyderabad, India",
      roomType: "balcony",
      styles: ["modern", "minimalist"],
      budgetRange: "₹3L - ₹6L",
      duration: "3 weeks",
      area: "150 sq ft",
      teamSize: "2 designers",
      rating: 4,
      beforeImage: Balcony3,
      afterImage: Balcony3,
      additionalImages: [Balcony3],
      description: "Sleek and functional balcony with clean lines and smart storage.",
      fullDescription: "A contemporary balcony design that maximizes space and functionality while maintaining a minimalist aesthetic.",
      challenges: [
        "Creating adequate storage in a small space",
        "Selecting durable, low-maintenance materials",
        "Maintaining an uncluttered look"
      ],
      client: {
        name: "Priya Sharma",
        role: "UX Designer",
        avatar: "https://randomuser.me/api/portraits/women/63.jpg",
        testimonial: "The perfect balance of form and function. I love how organized and spacious it feels!"
      }
    },
    {
      id: 103,
      title: "Bohemian Rooftop Escape",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "balcony",
      styles: ["bohemian", "eclectic"],
      budgetRange: "₹4L - ₹7L",
      duration: "4 weeks",
      area: "200 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Balcony4,
      afterImage: Balcony4,
      additionalImages: [Balcony4],
      description: "Vibrant and cozy rooftop balcony with eclectic decor and comfortable seating.",
      fullDescription: "A colorful and inviting rooftop space that combines comfort with artistic expression, perfect for entertaining or relaxing.",
      challenges: [
        "Creating a wind-resistant design",
        "Balancing colors and patterns",
        "Ensuring privacy from neighboring buildings"
      ],
      client: {
        name: "Neha Kapoor",
        role: "Artist",
        avatar: "https://randomuser.me/api/portraits/women/64.jpg",
        testimonial: "This balcony reflects my artistic personality perfectly. It's my little urban oasis!"
      }
    },
    {
      id: 104,
      title: "Japanese Zen Balcony",
      location: "Hitech City, Hyderabad, India",
      roomType: "balcony",
      styles: ["zen", "japanese"],
      budgetRange: "₹6L - ₹9L",
      duration: "5 weeks",
      area: "180 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Balcony5,
      afterImage: Balcony5,
      additionalImages: [Balcony5],
      description: "Tranquil balcony inspired by Japanese garden design principles.",
      fullDescription: "A peaceful retreat featuring natural materials, flowing water elements, and carefully curated plants that create a sense of harmony and balance.",
      challenges: [
        "Sourcing authentic Japanese design elements",
        "Creating a water feature in a small space",
        "Selecting plants that thrive in the local climate"
      ],
      client: {
        name: "Aarav Mehta",
        role: "Tech Entrepreneur",
        avatar: "https://randomuser.me/api/portraits/men/65.jpg",
        testimonial: "The sound of the water feature instantly relaxes me after a long day of work. It's my personal meditation space."
      }
    },
    {
      id: 105,
      title: "Modern Industrial Balcony",
      location: "Madhapur, Hyderabad, India",
      roomType: "balcony",
      styles: ["industrial", "modern"],
      budgetRange: "₹5L - ₹8L",
      duration: "4 weeks",
      area: "160 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Balcony6,
      afterImage: Balcony6,
      additionalImages: [Balcony6],
      description: "Urban-chic balcony with industrial elements and contemporary furniture.",
      fullDescription: "A stylish outdoor space that combines raw industrial elements with modern comfort, featuring metal accents and comfortable seating.",
      challenges: [
        "Balancing industrial elements with comfort",
        "Selecting weather-resistant industrial materials",
        "Creating a cohesive look with the apartment's interior"
      ],
      client: {
        name: "Rohan Khanna",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/men/66.jpg",
        testimonial: "The industrial aesthetic is perfectly balanced with comfort. It's become our favorite spot in the apartment."
      }
    },
    {
      id: 106,
      title: "Tropical Paradise Balcony",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "balcony",
      styles: ["tropical", "luxury"],
      budgetRange: "₹7L - ₹12L",
      duration: "6 weeks",
      area: "220 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Balcony7,
      afterImage: Balcony7,
      additionalImages: [Balcony7],
      description: "Luxurious balcony that transports you to a tropical resort.",
      fullDescription: "An extravagant outdoor space featuring lush tropical plants, a small water feature, and premium outdoor furniture that creates a vacation-like atmosphere.",
      challenges: [
        "Maintaining tropical plants in the local climate",
        "Creating a microclimate for sensitive plants",
        "Ensuring proper drainage and irrigation"
      ],
      client: {
        name: "Ananya Reddy",
        role: "Interior Designer",
        avatar: "https://randomuser.me/api/portraits/women/67.jpg",
        testimonial: "This balcony makes me feel like I'm on a permanent vacation. The attention to detail is incredible!"
      }
    },
    {
      id: 107,
      title: "Compact Urban Balcony",
      location: "Kukatpally, Hyderabad, India",
      roomType: "balcony",
      styles: ["modern", "space-saving"],
      budgetRange: "₹2.5L - ₹4.5L",
      duration: "3 weeks",
      area: "100 sq ft",
      teamSize: "2 designers",
      rating: 4,
      beforeImage: Balcony8,
      afterImage: Balcony8,
      additionalImages: [Balcony8],
      description: "Smartly designed small balcony that maximizes every inch of space.",
      fullDescription: "A cleverly designed small balcony that proves you don't need a lot of space to create a functional and stylish outdoor area.",
      challenges: [
        "Creating multiple functional zones in a small space",
        "Selecting appropriately scaled furniture",
        "Maximizing storage without feeling cramped"
      ],
      client: {
        name: "Vikram Joshi",
        role: "Software Developer",
        avatar: "https://randomuser.me/api/portraits/men/68.jpg",
        testimonial: "I'm amazed at how much functionality we fit into such a small space. It's my favorite spot to work remotely!"
      }
    },
    {
      id: 108,
      title: "Mediterranean Courtyard Balcony",
      location: "Gachibowli, Hyderabad, India",
      roomType: "balcony",
      styles: ["mediterranean", "rustic"],
      budgetRange: "₹8L - ₹14L",
      duration: "7 weeks",
      area: "250 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Balcony9,
      afterImage: Balcony9,
      additionalImages: [Balcony9],
      description: "Charming balcony inspired by Mediterranean courtyards.",
      fullDescription: "A romantic outdoor space featuring terracotta tiles, wrought iron details, and lush greenery that captures the essence of Mediterranean living.",
      challenges: [
        "Sourcing authentic Mediterranean materials",
        "Creating a microclimate for Mediterranean plants",
        "Ensuring the design complements the building's architecture"
      ],
      client: {
        name: "Sofia & Raj Patel",
        role: "Restaurant Owners",
        avatar: "https://randomuser.me/api/portraits/women/69.jpg",
        testimonial: "This balcony reminds us of our honeymoon in Greece. It's like having a piece of the Mediterranean at home!"
      }
    },
    {
      id: 109,
      title: "Modern Rooftop Lounge",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "balcony",
      styles: ["modern", "luxury"],
      budgetRange: "₹15L - ₹25L",
      duration: "8 weeks",
      area: "400 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Balcony10,
      afterImage: Balcony10,
      additionalImages: [Balcony10],
      description: "Stunning rooftop transformation with panoramic city views.",
      fullDescription: "A luxurious rooftop retreat featuring a lounge area, dining space, and small kitchenette, perfect for entertaining or relaxing while enjoying the city skyline.",
      challenges: [
        "Creating windbreaks without blocking views",
        "Selecting weather-resistant luxury materials",
        "Incorporating lighting for evening use"
      ],
      client: {
        name: "Arjun Malhotra",
        role: "Business Tycoon",
        avatar: "https://randomuser.me/api/portraits/men/70.jpg",
        testimonial: "Our rooftop has become the ultimate entertainment space. The views combined with the design are absolutely spectacular!"
      }
    },
    {
      id: 110,
      title: "Herb Garden Balcony",
      location: "Secunderabad, Telangana, India",
      roomType: "balcony",
      styles: ["rustic", "garden"],
      budgetRange: "₹3L - ₹5L",
      duration: "3 weeks",
      area: "120 sq ft",
      teamSize: "2 designers",
      rating: 4,
      beforeImage: Balcony11,
      afterImage: Balcony11,
      additionalImages: [Balcony11],
      description: "Charming balcony transformed into a productive herb garden.",
      fullDescription: "A functional and beautiful space that combines comfortable seating with raised garden beds for growing herbs and small vegetables.",
      challenges: [
        "Creating proper drainage for the garden beds",
        "Selecting herbs that thrive in the local climate",
        "Maintaining a balance between gardening and living space"
      ],
      client: {
        name: "Priya & Ramesh Nair",
        role: "Food Bloggers",
        avatar: "https://randomuser.me/api/portraits/women/71.jpg",
        testimonial: "Having fresh herbs right outside our kitchen has transformed our cooking. The design is both practical and beautiful!"
      }
    },
    {
      id: 111,
      title: "Minimalist Japanese Balcony",
      location: "Hitech City, Hyderabad, India",
      roomType: "balcony",
      styles: ["japanese", "minimalist"],
      budgetRange: "₹4L - ₹7L",
      duration: "4 weeks",
      area: "150 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Balcony12,
      afterImage: Balcony12,
      additionalImages: [Balcony12],
      description: "Serene balcony inspired by Japanese minimalism.",
      fullDescription: "A peaceful retreat featuring clean lines, natural materials, and carefully curated elements that embody the Japanese principle of 'ma' (negative space).",
      challenges: [
        "Creating a sense of space in a small area",
        "Sourcing authentic Japanese materials",
        "Maintaining simplicity without feeling sparse"
      ],
      client: {
        name: "Kenji Tanaka",
        role: "Tech Executive",
        avatar: "https://randomuser.me/api/portraits/men/72.jpg",
        testimonial: "This balcony reminds me of home in Kyoto. It's the perfect place for my morning tea and meditation."
      }
    },
    {
      id: 112,
      title: "Cozy Reading Nook Balcony",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "balcony",
      styles: ["bohemian", "eclectic"],
      budgetRange: "₹3.5L - ₹6L",
      duration: "3 weeks",
      area: "130 sq ft",
      teamSize: "2 designers",
      rating: 5,
      beforeImage: Balcony1, // Reusing Balcony1 as we've reached the end of our 12 images
      afterImage: Balcony1,
      additionalImages: [Balcony1],
      description: "Charming balcony transformed into the perfect reading retreat.",
      fullDescription: "A cozy corner featuring a comfortable daybed, soft lighting, and weather-resistant bookshelves, creating the perfect spot to escape with a good book.",
      challenges: [
        "Creating comfortable seating that's weather-resistant",
        "Providing adequate lighting for reading",
        "Protecting books from the elements"
      ],
      client: {
        name: "Ananya Desai",
        role: "Author",
        avatar: "https://randomuser.me/api/portraits/women/73.jpg",
        testimonial: "As a writer, I needed a peaceful spot to read and gather my thoughts. This balcony has become my creative sanctuary!"
      }
    },
    // Bathroom Projects (12 cards)
    {
      id: 200,
      title: "Luxury Spa Retreat Bathroom",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "bathroom",
      styles: ["luxury", "spa"],
      budgetRange: "₹15L - ₹20L",
      duration: "8 weeks",
      area: "250 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Bathroom1,
      afterImage: Bathroom1,
      additionalImages: [Bathroom1, Bathroom2, Bathroom3],
      description: "Opulent master bathroom with a freestanding tub, walk-in rain shower, and custom vanity.",
      fullDescription: "This luxurious bathroom transformation features premium marble finishes, smart lighting, and a spacious walk-in shower with multiple shower heads. The freestanding tub serves as the centerpiece, while the custom vanity provides ample storage.",
      challenges: [
        "Creating a seamless wet area with proper drainage",
        "Integrating smart home technology",
        "Sourcing matching marble slabs for a consistent look"
      ],
      client: {
        name: "Priya Reddy",
        role: "Entrepreneur",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        testimonial: "This bathroom is my personal sanctuary. The attention to detail is incredible, and it feels like a five-star resort every day!"
      }
    },
    {
      id: 201,
      title: "Modern Minimalist Bath Oasis",
      location: "Gachibowli, Hyderabad, India",
      roomType: "bathroom",
      styles: ["modern", "minimalist"],
      budgetRange: "₹10L - ₹14L",
      duration: "6 weeks",
      area: "180 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: Bathroom2,
      afterImage: Bathroom2,
      additionalImages: [Bathroom2, Bathroom1, Bathroom3],
      description: "Clean lines and natural materials create a serene, spa-like atmosphere in this modern bathroom.",
      fullDescription: "Featuring a floating vanity, frameless glass shower, and large format tiles, this bathroom maximizes space while maintaining a minimalist aesthetic. The neutral color palette creates a calming environment.",
      challenges: [
        "Achieving perfect tile alignment",
        "Installing the floating vanity securely",
        "Creating adequate storage in a minimalist design"
      ],
      client: {
        name: "Rahul Sharma",
        role: "Tech Professional",
        avatar: "https://randomuser.me/api/portraits/men/54.jpg",
        testimonial: "The minimalist design is exactly what we wanted. It's so easy to keep clean and maintain!"
      }
    },
    {
      id: 202,
      title: "Rustic Farmhouse Bathroom",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "bathroom",
      styles: ["rustic", "farmhouse"],
      budgetRange: "₹12L - ₹16L",
      duration: "7 weeks",
      area: "200 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Bathroom3,
      afterImage: Bathroom3,
      additionalImages: [Bathroom3, Bathroom4, Bathroom5],
      description: "Charming farmhouse bathroom with shiplap walls, freestanding tub, and vintage fixtures.",
      fullDescription: "This bathroom combines rustic charm with modern amenities. The shiplap walls, wooden beams, and vintage-style fixtures create a cozy atmosphere, while the modern plumbing and lighting ensure functionality.",
      challenges: [
        "Sourcing authentic vintage fixtures",
        "Balancing rustic elements with modern functionality",
        "Ensuring proper waterproofing"
      ],
      client: {
        name: "Ananya Patel",
        role: "Interior Designer",
        avatar: "https://randomuser.me/api/portraits/women/45.jpg",
        testimonial: "The team perfectly captured the farmhouse aesthetic we were going for. The attention to detail is remarkable!"
      }
    },
    {
      id: 203,
      title: "Contemporary Wet Room",
      location: "Hitech City, Hyderabad, India",
      roomType: "bathroom",
      styles: ["contemporary", "minimalist"],
      budgetRange: "₹14L - ₹18L",
      duration: "9 weeks",
      area: "220 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Bathroom4,
      afterImage: Bathroom4,
      additionalImages: [Bathroom4, Bathroom5, Bathroom6],
      description: "Sleek wet room with floor-to-ceiling tiles and a seamless shower area.",
      fullDescription: "This modern wet room features large format tiles, a linear drain, and a frameless glass partition. The floating vanity and wall-mounted fixtures create a clean, open feel.",
      challenges: [
        "Creating a perfectly sloped floor for drainage",
        "Installing the large format tiles without visible grout lines",
        "Waterproofing the entire space"
      ],
      client: {
        name: "Vikram Mehta",
        role: "Corporate Executive",
        avatar: "https://randomuser.me/api/portraits/men/62.jpg",
        testimonial: "The wet room design is both beautiful and practical. We love the modern, spa-like feel!"
      }
    },
    {
      id: 204,
      title: "Luxury Master Ensuite",
      location: "Kondapur, Hyderabad, India",
      roomType: "bathroom",
      styles: ["luxury", "modern"],
      budgetRange: "₹20L - ₹25L",
      duration: "10 weeks",
      area: "280 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Bathroom5,
      afterImage: Bathroom5,
      additionalImages: [Bathroom5, Bathroom6, Bathroom7],
      description: "Opulent master bathroom with his-and-hers vanities, a soaking tub, and a spacious shower.",
      fullDescription: "This luxurious master bathroom features premium marble finishes, custom cabinetry, and high-end fixtures. The separate water closet, large shower with multiple shower heads, and freestanding tub create a true retreat.",
      challenges: [
        "Coordinating the installation of custom cabinetry",
        "Ensuring proper lighting for the large space",
        "Selecting matching marble slabs"
      ],
      client: {
        name: "Rajesh & Meera Kapoor",
        role: "Business Owners",
        avatar: "https://randomuser.me/api/portraits/men/33.jpg",
        testimonial: "This bathroom is our personal sanctuary. The team delivered beyond our expectations!"
      }
    },
    {
      id: 205,
      title: "Compact Modern Bathroom",
      location: "Kukatpally, Hyderabad, India",
      roomType: "bathroom",
      styles: ["modern", "compact"],
      budgetRange: "₹6L - ₹9L",
      duration: "4 weeks",
      area: "120 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Bathroom6,
      afterImage: Bathroom6,
      additionalImages: [Bathroom6, Bathroom7, Bathroom8],
      description: "Space-efficient modern bathroom with clever storage solutions and a walk-in shower.",
      fullDescription: "This compact bathroom makes the most of limited space with a wall-hung vanity, recessed storage, and a frameless glass shower. The light color palette and large mirror create a sense of spaciousness.",
      challenges: [
        "Maximizing storage in a small space",
        "Fitting all necessary fixtures comfortably",
        "Ensuring good ventilation"
      ],
      client: {
        name: "Amit Joshi",
        role: "Software Engineer",
        avatar: "https://randomuser.me/api/portraits/men/47.jpg",
        testimonial: "I can't believe how spacious this small bathroom feels now. The storage solutions are genius!"
      }
    },
    {
      id: 206,
      title: "Industrial Chic Bathroom",
      location: "Gachibowli, Hyderabad, India",
      roomType: "bathroom",
      styles: ["industrial", "modern"],
      budgetRange: "₹14L - ₹18L",
      duration: "7 weeks",
      area: "190 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Bathroom7,
      afterImage: Bathroom7,
      additionalImages: [Bathroom7, Bathroom8, Bathroom9],
      description: "Edgy industrial-style bathroom with exposed pipes, concrete finishes, and matte black fixtures.",
      fullDescription: "This bold bathroom design features polished concrete countertops, subway tiles, and exposed plumbing. The large mirror and strategic lighting help balance the industrial elements with warmth.",
      challenges: [
        "Sourcing industrial-style fixtures",
        "Achieving the right concrete finish",
        "Balancing the industrial look with comfort"
      ],
      client: {
        name: "Neha Malhotra",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/women/38.jpg",
        testimonial: "The industrial aesthetic is executed perfectly. It's exactly the bold statement we wanted!"
      }
    },
    {
      id: 207,
      title: "Spa-Inspired Master Bath",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "bathroom",
      styles: ["spa", "luxury"],
      budgetRange: "₹16L - ₹22L",
      duration: "9 weeks",
      area: "240 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Bathroom8,
      afterImage: Bathroom8,
      additionalImages: [Bathroom8, Bathroom9, Bathroom10],
      description: "Serene spa-like bathroom with a soaking tub, steam shower, and heated floors.",
      fullDescription: "This luxurious bathroom features natural stone, wood accents, and a neutral color palette. The steam shower, freestanding tub, and heated floors create a true spa experience at home.",
      challenges: [
        "Installing the steam shower system",
        "Integrating heated floors",
        "Maintaining a cohesive design with multiple materials"
      ],
      client: {
        name: "Anjali & Rohan Khanna",
        role: "Doctors",
        avatar: "https://randomuser.me/api/portraits/women/51.jpg",
        testimonial: "Coming home to this bathroom is like checking into a luxury resort every day!"
      }
    },
    {
      id: 208,
      title: "Modern Black & White Bathroom",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "bathroom",
      styles: ["modern", "monochrome"],
      budgetRange: "₹12L - ₹16L",
      duration: "6 weeks",
      area: "180 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: Bathroom9,
      afterImage: Bathroom9,
      additionalImages: [Bathroom9, Bathroom10, Bathroom11],
      description: "Striking black and white bathroom with geometric tiles and gold accents.",
      fullDescription: "This high-contrast bathroom features black floor tiles, white subway tiles, and brass fixtures. The large mirror and glass shower enclosure keep the space feeling open and airy.",
      challenges: [
        "Achieving perfect tile alignment",
        "Balancing the dark and light elements",
        "Selecting the right grout color"
      ],
      client: {
        name: "Rahul Verma",
        role: "Fashion Designer",
        avatar: "https://randomuser.me/api/portraits/men/56.jpg",
        testimonial: "The black and white scheme is so dramatic and elegant. It's exactly what I envisioned!"
      }
    },
    {
      id: 209,
      title: "Coastal Retreat Bathroom",
      location: "Gachibowli, Hyderabad, India",
      roomType: "bathroom",
      styles: ["coastal", "relaxed"],
      budgetRange: "₹10L - ₹14L",
      duration: "5 weeks",
      area: "170 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Bathroom10,
      afterImage: Bathroom10,
      additionalImages: [Bathroom10, Bathroom11, Bathroom12],
      description: "Light and airy bathroom with a coastal color palette and natural materials.",
      fullDescription: "This beach-inspired bathroom features soft blue walls, white shiplap, and driftwood accents. The freestanding tub and open shower create a relaxed, vacation-like atmosphere.",
      challenges: [
        "Achieving the right shade of blue",
        "Sourcing weather-appropriate materials",
        "Creating a cohesive coastal look"
      ],
      client: {
        name: "Priya & Arjun Nair",
        role: "Restaurant Owners",
        avatar: "https://randomuser.me/api/portraits/women/42.jpg",
        testimonial: "This bathroom makes us feel like we're on vacation every day. The coastal vibe is perfect!"
      }
    },
    {
      id: 210,
      title: "Luxury Marble Bathroom",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "bathroom",
      styles: ["luxury", "classic"],
      budgetRange: "₹25L - ₹30L",
      duration: "12 weeks",
      area: "300 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Bathroom11,
      afterImage: Bathroom11,
      additionalImages: [Bathroom11, Bathroom12, Bathroom1],
      description: "Opulent marble bathroom with a statement chandelier and freestanding tub.",
      fullDescription: "This grand bathroom features floor-to-ceiling marble, a crystal chandelier, and custom cabinetry. The spacious shower, soaking tub, and dual vanities provide ultimate luxury.",
      challenges: [
        "Sourcing and installing large marble slabs",
        "Installing the chandelier safely",
        "Coordinating the various luxury elements"
      ],
      client: {
        name: "The Malhotra Family",
        role: "Business Tycoons",
        avatar: "https://randomuser.me/api/portraits/men/65.jpg",
        testimonial: "This bathroom is the epitome of luxury. The marble work is absolutely stunning!"
      }
    },
    {
      id: 211,
      title: "Modern Rustic Bathroom",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "bathroom",
      styles: ["rustic", "modern"],
      budgetRange: "₹14L - ₹18L",
      duration: "7 weeks",
      area: "200 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Bathroom12,
      afterImage: Bathroom12,
      additionalImages: [Bathroom12, Bathroom1, Bathroom2],
      description: "Warm and inviting bathroom with wood accents, stone finishes, and modern fixtures.",
      fullDescription: "This bathroom combines natural materials like wood and stone with clean, modern lines. The freestanding tub, walk-in shower, and double vanity create a luxurious yet comfortable space.",
      challenges: [
        "Balancing rustic and modern elements",
        "Selecting durable natural materials",
        "Ensuring proper lighting for the space"
      ],
      client: {
        name: "Riya & Karan Mehra",
        role: "Interior Designers",
        avatar: "https://randomuser.me/api/portraits/women/48.jpg",
        testimonial: "The mix of rustic and modern is perfect. It's exactly the warm, inviting space we wanted!"
      }
    },
    {
      id: 212,
      title: "Compact Guest Bathroom",
      location: "Hitech City, Hyderabad, India",
      roomType: "bathroom",
      styles: ["modern", "compact"],
      budgetRange: "₹5L - ₹8L",
      duration: "3 weeks",
      area: "90 sq ft",
      teamSize: "2 designers",
      rating: 4,
      beforeImage: Bathroom1,
      afterImage: Bathroom2,
      additionalImages: [Bathroom3, Bathroom4],
      description: "Efficient and stylish guest bathroom with space-saving solutions.",
      fullDescription: "This compact guest bathroom makes the most of limited space with a wall-hung toilet, corner sink, and sliding door. The light color palette and large mirror create a sense of spaciousness.",
      challenges: [
        "Fitting all necessary fixtures in a small space",
        "Creating adequate storage",
        "Ensuring good ventilation"
      ],
      client: {
        name: "Neha Kapoor",
        role: "Doctor",
        avatar: "https://randomuser.me/api/portraits/women/38.jpg",
        testimonial: "Coming home to this bathroom makes every stressful day worth it."
      }
    },
    {
      id: 201,
      title: "Compact Modern Bathroom",
      location: "Vijayawada, Andhra Pradesh, India",
      roomType: "bathroom",
      styles: ["modern", "minimalist"],
      budgetRange: "₹3L - ₹5L",
      duration: "4 weeks",
      area: "90 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Bathroom2,
      afterImage: Bathroom2,
      additionalImages: [Bathroom2],
      description: "Smart small-space bathroom design with wall-mounted fixtures and clever storage.",
      fullDescription: "A functional and stylish bathroom that maximizes every square inch.",
      challenges: [
        "Creating storage in limited space",
        "Making the room feel larger",
        "Selecting space-saving fixtures"
      ],
      client: {
        name: "Arjun Mehta",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/men/41.jpg",
        testimonial: "The space-saving solutions in this bathroom are brilliant!"
      }
    },
    // ... (10 more bathroom projects)
    
    // Bedroom Projects (12 cards)
    {
      id: 300,
      title: "Luxury Master Suite",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "bedroom",
      styles: ["luxury", "contemporary"],
      budgetRange: "₹15L - ₹25L",
      duration: "8 weeks",
      area: "450 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Bedroom1,
      afterImage: Bedroom1,
      additionalImages: [Bedroom1],
      description: "Opulent master bedroom with a sitting area, walk-in closet, and en-suite bathroom.",
      fullDescription: "A lavish retreat featuring custom millwork, designer lighting, and premium finishes.",
      challenges: [
        "Creating distinct zones within one space",
        "Integrating smart home technology",
        "Selecting luxurious yet comfortable furnishings"
      ],
      client: {
        name: "Vikram Aditya",
        role: "Tech Entrepreneur",
        avatar: "https://randomuser.me/api/portraits/men/48.jpg",
        testimonial: "This bedroom is more than we ever imagined - it's our personal sanctuary."
      }
    },
    {
      id: 301,
      title: "Modern Minimalist Bedroom",
      location: "Guntur, Andhra Pradesh, India",
      roomType: "bedroom",
      styles: ["minimalist", "scandinavian"],
      budgetRange: "₹5L - ₹8L",
      duration: "5 weeks",
      area: "280 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Bedroom2,
      afterImage: Bedroom2,
      additionalImages: [Bedroom2],
      description: "Calming bedroom with clean lines, neutral tones, and smart storage solutions.",
      fullDescription: "A peaceful retreat designed for rest and relaxation with a focus on simplicity.",
      challenges: [
        "Creating warmth in a minimalist design",
        "Maximizing storage without clutter",
        "Selecting the perfect neutral palette"
      ],
      client: {
        name: "Priya Nair",
        role: "Yoga Instructor",
        avatar: "https://randomuser.me/api/portraits/women/42.jpg",
        testimonial: "This bedroom helps me unwind completely after long days of teaching."
      }
    },
    {
      id: 302,
      title: "Luxury Master Suite",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "bedroom",
      styles: ["luxury", "modern"],
      budgetRange: "₹15L - ₹20L",
      duration: "8 weeks",
      area: "400 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Bedroom3,
      afterImage: Bedroom3,
      additionalImages: [Bedroom3],
      description: "Opulent master suite with a spacious walk-in closet and private balcony.",
      fullDescription: "A luxurious retreat featuring premium finishes, custom millwork, and smart home integration.",
      challenges: [
        "Creating a cohesive design with separate sleeping and sitting areas",
        "Integrating smart home technology seamlessly",
        "Selecting premium materials that balance luxury and comfort"
      ],
      client: {
        name: "Rahul Mehta",
        role: "Business Executive",
        avatar: "https://randomuser.me/api/portraits/men/51.jpg",
        testimonial: "The master suite is our personal sanctuary. The attention to detail is exceptional."
      }
    },
    {
      id: 303,
      title: "Modern Scandinavian Bedroom",
      location: "Gachibowli, Hyderabad, India",
      roomType: "bedroom",
      styles: ["scandinavian", "minimalist"],
      budgetRange: "₹8L - ₹12L",
      duration: "6 weeks",
      area: "300 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Bedroom4,
      afterImage: Bedroom4,
      additionalImages: [Bedroom4],
      description: "Light-filled bedroom with clean lines and natural materials.",
      fullDescription: "A serene space that combines functionality with minimalist Scandinavian design.",
      challenges: [
        "Maximizing natural light",
        "Creating warmth with a neutral palette",
        "Incorporating smart storage solutions"
      ],
      client: {
        name: "Priyanka Sharma",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/women/53.jpg",
        testimonial: "The perfect balance of form and function. I wake up feeling refreshed every morning."
      }
    },
    {
      id: 304,
      title: "Bohemian Chic Bedroom",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "bedroom",
      styles: ["bohemian", "eclectic"],
      budgetRange: "₹7L - ₹10L",
      duration: "5 weeks",
      area: "280 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Bedroom5,
      afterImage: Bedroom5,
      additionalImages: [Bedroom5],
      description: "Vibrant and cozy bedroom with eclectic decor and rich textures.",
      fullDescription: "A colorful retreat that reflects a free-spirited personality with global influences.",
      challenges: [
        "Balancing bold patterns and colors",
        "Creating a cohesive look with diverse elements",
        "Ensuring comfort remains paramount"
      ],
      client: {
        name: "Ananya Patel",
        role: "Artist",
        avatar: "https://randomuser.me/api/portraits/women/54.jpg",
        testimonial: "This bedroom is a true reflection of my personality - vibrant and full of life!"
      }
    },
    {
      id: 305,
      title: "Contemporary Master Bedroom",
      location: "Hitech City, Hyderabad, India",
      roomType: "bedroom",
      styles: ["contemporary", "modern"],
      budgetRange: "₹12L - ₹16L",
      duration: "7 weeks",
      area: "350 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Bedroom6,
      afterImage: Bedroom6,
      additionalImages: [Bedroom6],
      description: "Sleek and sophisticated master bedroom with premium finishes.",
      fullDescription: "A harmonious blend of modern design and timeless elegance.",
      challenges: [
        "Achieving a balance between aesthetics and functionality",
        "Selecting statement lighting fixtures",
        "Creating a cohesive color scheme"
      ],
      client: {
        name: "Vikram Reddy",
        role: "Tech Entrepreneur",
        avatar: "https://randomuser.me/api/portraits/men/55.jpg",
        testimonial: "The perfect blend of style and comfort. It's our personal retreat after long days."
      }
    },
    {
      id: 306,
      title: "Minimalist Guest Bedroom",
      location: "Madhapur, Hyderabad, India",
      roomType: "bedroom",
      styles: ["minimalist", "japandi"],
      budgetRange: "₹6L - ₹9L",
      duration: "4 weeks",
      area: "250 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Bedroom7,
      afterImage: Bedroom7,
      additionalImages: [Bedroom7],
      description: "Tranquil guest bedroom with clean lines and natural elements.",
      fullDescription: "A peaceful space that combines Japanese and Scandinavian design principles.",
      challenges: [
        "Creating a welcoming atmosphere with minimal elements",
        "Maximizing storage in a small space",
        "Selecting durable yet beautiful materials"
      ],
      client: {
        name: "Neha Kapoor",
        role: "Interior Designer",
        avatar: "https://randomuser.me/api/portraits/women/56.jpg",
        testimonial: "Our guests always compliment how peaceful and comfortable this room is."
      }
    },
    {
      id: 307,
      title: "Luxury Penthouse Bedroom",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "bedroom",
      styles: ["luxury", "modern"],
      budgetRange: "₹20L - ₹30L",
      duration: "10 weeks",
      area: "500 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Bedroom8,
      afterImage: Bedroom8,
      additionalImages: [Bedroom8],
      description: "Breathtaking penthouse bedroom with panoramic city views.",
      fullDescription: "An ultra-luxurious retreat featuring high-end finishes and custom design elements.",
      challenges: [
        "Working with the unique architectural features",
        "Selecting statement pieces that complement the view",
        "Ensuring privacy without compromising on views"
      ],
      client: {
        name: "Rajesh Khanna",
        role: "Business Tycoon",
        avatar: "https://randomuser.me/api/portraits/men/57.jpg",
        testimonial: "The bedroom is the crown jewel of our penthouse. Absolutely stunning!"
      }
    },
    {
      id: 308,
      title: "Cozy Cottage Bedroom",
      location: "Gandipet, Hyderabad, India",
      roomType: "bedroom",
      styles: ["rustic", "cottage"],
      budgetRange: "₹5L - ₹8L",
      duration: "5 weeks",
      area: "220 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Bedroom9,
      afterImage: Bedroom9,
      additionalImages: [Bedroom9],
      description: "Charming bedroom with rustic elements and vintage accents.",
      fullDescription: "A warm and inviting space that combines comfort with country charm.",
      challenges: [
        "Creating a cozy atmosphere",
        "Mixing vintage and modern elements",
        "Selecting durable, natural materials"
      ],
      client: {
        name: "Meera Nair",
        role: "Writer",
        avatar: "https://randomuser.me/api/portraits/women/58.jpg",
        testimonial: "This bedroom is my creative haven. It's the perfect place to write and dream."
      }
    },
    {
      id: 309,
      title: "Modern Farmhouse Bedroom",
      location: "Shamshabad, Hyderabad, India",
      roomType: "bedroom",
      styles: ["farmhouse", "modern"],
      budgetRange: "₹9L - ₹14L",
      duration: "6 weeks",
      area: "320 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Bedroom10,
      afterImage: Bedroom10,
      additionalImages: [Bedroom10],
      description: "Rustic charm meets modern comfort in this farmhouse-inspired bedroom.",
      fullDescription: "A perfect blend of traditional farmhouse elements with contemporary design.",
      challenges: [
        "Balancing rustic and modern elements",
        "Creating a warm, inviting atmosphere",
        "Selecting durable, family-friendly materials"
      ],
      client: {
        name: "Ravi Kumar",
        role: "Veterinarian",
        avatar: "https://randomuser.me/api/portraits/men/59.jpg",
        testimonial: "We wanted a bedroom that felt like a countryside retreat, and that's exactly what we got!"
      }
    },
    {
      id: 310,
      title: "Luxury Hotel-Style Bedroom",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "bedroom",
      styles: ["luxury", "hotel-inspired"],
      budgetRange: "₹18L - ₹25L",
      duration: "9 weeks",
      area: "450 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Bedroom11,
      afterImage: Bedroom11,
      additionalImages: [Bedroom11],
      description: "Five-star luxury in the comfort of your home.",
      fullDescription: "A lavish bedroom that rivals the finest luxury hotels with custom millwork and premium finishes.",
      challenges: [
        "Recreating a luxury hotel experience at home",
        "Selecting premium, durable materials",
        "Incorporating smart home technology"
      ],
      client: {
        name: "Anil Kapoor",
        role: "Hotelier",
        avatar: "https://randomuser.me/api/portraits/men/60.jpg",
        testimonial: "As a hotelier, I'm extremely particular about design. This bedroom exceeds even my high standards."
      }
    },
    {
      id: 311,
      title: "Teen's Modern Bedroom",
      location: "Kukatpally, Hyderabad, India",
      roomType: "bedroom",
      styles: ["modern", "youthful"],
      budgetRange: "₹7L - ₹11L",
      duration: "5 weeks",
      area: "200 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Bedroom12,
      afterImage: Bedroom12,
      additionalImages: [Bedroom12],
      description: "Stylish and functional bedroom designed for a modern teenager.",
      fullDescription: "A space that grows with your teen, featuring smart storage and study areas.",
      challenges: [
        "Creating a space that appeals to teens",
        "Maximizing functionality in a small space",
        "Selecting durable, easy-to-clean materials"
      ],
      client: {
        name: "The Sharma Family",
        role: "Parents",
        avatar: "https://randomuser.me/api/portraits/women/61.jpg",
        testimonial: "Our daughter loves her new room! It's stylish, functional, and has plenty of space for studying and relaxing."
      }
    },
    {
      id: 400,
      title: "Elegant Formal Dining Room",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "dining",
      styles: ["formal", "traditional"],
      budgetRange: "₹12L - ₹18L",
      duration: "6 weeks",
      area: "350 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Dining1,
      afterImage: Dining1,
      additionalImages: [Dining1],
      description: "Stately dining room with custom millwork, designer lighting, and seating for twelve.",
      fullDescription: "A sophisticated space designed for both intimate family meals and grand entertaining.",
      challenges: [
        "Creating an impressive yet inviting atmosphere",
        "Designing custom built-ins for storage and display",
        "Selecting statement lighting"
      ],
      client: {
        name: "Rajiv Malhotra",
        role: "Corporate Executive",
        avatar: "https://randomuser.me/api/portraits/men/55.jpg",
        testimonial: "This dining room has transformed how we entertain - it's absolutely stunning."
      }
    },
    {
      id: 401,
      title: "Modern Open-Concept Dining",
      location: "Vizianagaram, Andhra Pradesh, India",
      roomType: "dining",
      styles: ["modern", "open-concept"],
      budgetRange: "₹6L - ₹10L",
      duration: "5 weeks",
      area: "280 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Dining2,
      afterImage: Dining2,
      additionalImages: [Dining2],
      description: "Sleek dining space that flows seamlessly into the kitchen and living areas.",
      fullDescription: "A contemporary dining area designed for both everyday meals and social gatherings.",
      challenges: [
        "Creating definition in an open space",
        "Ensuring visual flow between areas",
        "Selecting durable, family-friendly materials"
      ],
      client: {
        name: "Sunita Rao",
        role: "Interior Designer",
        avatar: "https://randomuser.me/api/portraits/women/47.jpg",
        testimonial: "The open flow between spaces is perfect for our family gatherings."
      }
    }
    ,
    {
      id: 402,
      title: "Rustic Farmhouse Dining",
      location: "Guntur, Andhra Pradesh, India",
      roomType: "dining",
      styles: ["rustic", "farmhouse"],
      budgetRange: "₹8L - ₹12L",
      duration: "6 weeks",
      area: "320 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Dining3,
      afterImage: Dining3,
      additionalImages: [Dining3],
      description: "Charming farmhouse dining with reclaimed wood table and vintage accents.",
      fullDescription: "A warm and inviting space that combines rustic charm with modern comfort, perfect for family gatherings.",
      challenges: [
        "Sourcing authentic reclaimed materials",
        "Balancing rustic and modern elements",
        "Creating a cohesive look with mixed seating"
      ],
      client: {
        name: "Priya Reddy",
        role: "Chef",
        avatar: "https://randomuser.me/api/portraits/women/62.jpg",
        testimonial: "The perfect blend of style and comfort for our family meals. We love the warm, inviting atmosphere."
      }
    },
    {
      id: 403,
      title: "Minimalist Scandinavian Dining",
      location: "Kukatpally, Hyderabad, India",
      roomType: "dining",
      styles: ["minimalist", "scandinavian"],
      budgetRange: "₹7L - ₹11L",
      duration: "5 weeks",
      area: "250 sq ft",
      teamSize: "3 designers",
      rating: 4,
      beforeImage: Dining4,
      afterImage: Dining4,
      additionalImages: [Dining4],
      description: "Clean lines and functional design in this light-filled dining space.",
      fullDescription: "A minimalist approach with natural wood tones and functional furniture, creating a calm and inviting atmosphere.",
      challenges: [
        "Maintaining simplicity without being stark",
        "Maximizing natural light",
        "Selecting pieces with both form and function"
      ],
      client: {
        name: "Rahul Verma",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/men/63.jpg",
        testimonial: "The perfect balance of beauty and functionality. We love how peaceful this space feels."
      }
    },
    {
      id: 404,
      title: "Luxury Contemporary Dining",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "dining",
      styles: ["luxury", "contemporary"],
      budgetRange: "₹20L - ₹30L",
      duration: "10 weeks",
      area: "400 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Dining5,
      afterImage: Dining5,
      additionalImages: [Dining5],
      description: "Opulent dining space with designer lighting and custom furniture.",
      fullDescription: "A statement-making dining room featuring high-end finishes, custom millwork, and designer lighting that creates a dramatic yet inviting atmosphere.",
      challenges: [
        "Sourcing unique, high-end materials",
        "Creating a cohesive design with statement pieces",
        "Ensuring the space remains functional for daily use"
      ],
      client: {
        name: "Vikram Oberoi",
        role: "Business Tycoon",
        avatar: "https://randomuser.me/api/portraits/men/64.jpg",
        testimonial: "The attention to detail is extraordinary. This dining room exceeds all expectations."
      }
    },
    {
      id: 405,
      title: "Bohemian Eclectic Dining",
      location: "Hitech City, Hyderabad, India",
      roomType: "dining",
      styles: ["bohemian", "eclectic"],
      budgetRange: "₹9L - ₹14L",
      duration: "7 weeks",
      area: "300 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: Dining6,
      afterImage: Dining6,
      additionalImages: [Dining6],
      description: "Vibrant and artistic dining space with global influences.",
      fullDescription: "A colorful mix of patterns, textures, and cultural elements that create a warm, inviting space for gatherings.",
      challenges: [
        "Balancing bold patterns and colors",
        "Creating cohesion with diverse elements",
        "Ensuring the space remains functional"
      ],
      client: {
        name: "Maya Desai",
        role: "Travel Blogger",
        avatar: "https://randomuser.me/api/portraits/women/65.jpg",
        testimonial: "Every meal feels like a journey around the world. We love the energy of this space!"
      }
    },
    {
      id: 406,
      title: "Industrial Chic Dining",
      location: "Secunderabad, Telangana, India",
      roomType: "dining",
      styles: ["industrial", "modern"],
      budgetRange: "₹11L - ₹16L",
      duration: "6 weeks",
      area: "320 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: Dining7,
      afterImage: Dining7,
      additionalImages: [Dining7],
      description: "Edgy industrial design meets modern comfort in this unique dining space.",
      fullDescription: "Featuring exposed brick, metal accents, and reclaimed wood, this dining area has an urban loft feel while maintaining warmth and comfort.",
      challenges: [
        "Softening industrial elements for comfort",
        "Ensuring proper lighting for dining",
        "Selecting materials that balance warmth and edge"
      ],
      client: {
        name: "Arjun Malhotra",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/men/66.jpg",
        testimonial: "The perfect blend of raw and refined. This space has so much character!"
      }
    },
    {
      id: 407,
      title: "Coastal Breeze Dining",
      location: "Vishakhapatnam, Andhra Pradesh, India",
      roomType: "dining",
      styles: ["coastal", "light-filled"],
      budgetRange: "₹10L - ₹15L",
      duration: "5 weeks",
      area: "280 sq ft",
      teamSize: "3 designers",
      rating: 5,
      beforeImage: Dining8,
      afterImage: Dining8,
      additionalImages: [Dining8],
      description: "Light and airy dining space with coastal influences.",
      fullDescription: "This dining area features a soothing color palette, natural textures, and plenty of natural light, creating a relaxed, vacation-like atmosphere.",
      challenges: [
        "Creating a beachy feel in an urban setting",
        "Selecting durable, family-friendly fabrics",
        "Maximizing natural light"
      ],
      client: {
        name: "Neha Kapoor",
        role: "Interior Designer",
        avatar: "https://randomuser.me/api/portraits/women/67.jpg",
        testimonial: "We feel like we're on vacation every time we sit down to eat. The space is so peaceful."
      }
    },
    {
      id: 408,
      title: "Mid-Century Modern Dining",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "dining",
      styles: ["mid-century", "modern"],
      budgetRange: "₹12L - ₹18L",
      duration: "7 weeks",
      area: "300 sq ft",
      teamSize: "4 designers",
      rating: 5,
      beforeImage: Dining9,
      afterImage: Dining9,
      additionalImages: [Dining9],
      description: "Retro-inspired dining space with clean lines and organic shapes.",
      fullDescription: "This dining area pays homage to mid-century modern design with its teak furniture, tapered legs, and atomic-age inspired lighting, creating a space that's both nostalgic and contemporary.",
      challenges: [
        "Finding authentic mid-century pieces",
        "Balancing retro and modern elements",
        "Creating a cohesive color scheme"
      ],
      client: {
        name: "Aarav Sharma",
        role: "Vintage Car Collector",
        avatar: "https://randomuser.me/api/portraits/men/68.jpg",
        testimonial: "The perfect blend of retro charm and modern comfort. It's like stepping back in time, but with all the conveniences of today."
      }
    },
    {
      id: 409,
      title: "French Country Dining",
      location: "Gachibowli, Hyderabad, India",
      roomType: "dining",
      styles: ["french-country", "elegant"],
      budgetRange: "₹14L - ₹20L",
      duration: "8 weeks",
      area: "350 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Dining10,
      afterImage: Dining10,
      additionalImages: [Dining10],
      description: "Romantic and elegant dining space with French country charm.",
      fullDescription: "This dining room features distressed wood, soft pastel colors, and delicate floral patterns, creating a warm, inviting atmosphere for long, leisurely meals.",
      challenges: [
        "Achieving an authentic French country look",
        "Balancing elegance with comfort",
        "Selecting the perfect chandelier as a focal point"
      ],
      client: {
        name: "Ishaan Choudhary",
        role: "Restaurateur",
        avatar: "https://randomuser.me/api/portraits/men/69.jpg",
        testimonial: "We wanted a dining room that felt like a countryside French bistro, and that's exactly what we got!"
      }
    },
    {
      id: 410,
      title: "Asian Zen Dining",
      location: "Madhapur, Hyderabad, India",
      roomType: "dining",
      styles: ["asian", "zen"],
      budgetRange: "₹13L - ₹19L",
      duration: "7 weeks",
      area: "320 sq ft",
      teamSize: "4 designers",
      rating: 4,
      beforeImage: Dining11,
      afterImage: Dining11,
      additionalImages: [Dining11],
      description: "Serene dining space inspired by Asian design principles.",
      fullDescription: "This dining area features clean lines, natural materials, and a minimalist approach, creating a peaceful atmosphere for mindful dining and conversation.",
      challenges: [
        "Creating a sense of tranquility",
        "Incorporating traditional elements authentically",
        "Ensuring the space remains functional for daily use"
      ],
      client: {
        name: "Mei Ling",
        role: "Yoga Instructor",
        avatar: "https://randomuser.me/api/portraits/women/70.jpg",
        testimonial: "The perfect space for mindful meals. The energy is so peaceful and balanced."
      }
    },
    {
      id: 411,
      title: "Glamorous Art Deco Dining",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "dining",
      styles: ["art-deco", "glamorous"],
      budgetRange: "₹18L - ₹25L",
      duration: "9 weeks",
      area: "380 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Dining12,
      afterImage: Dining12,
      additionalImages: [Dining12],
      description: "Opulent dining space inspired by the roaring twenties.",
      fullDescription: "This dining room features rich jewel tones, geometric patterns, and luxurious materials, creating a sense of drama and sophistication perfect for entertaining.",
      challenges: [
        "Sourcing authentic Art Deco elements",
        "Balancing bold patterns and colors",
        "Creating a space that feels grand but not overwhelming"
      ],
      client: {
        name: "Nikhil Malhotra",
        role: "Fashion Designer",
        avatar: "https://randomuser.me/api/portraits/men/71.jpg",
        testimonial: "This dining room is a showstopper. It's like stepping into a Hollywood golden age film set!"
      }
    },
    {
      id: 500,
      title: "Luxury Modern Apartment Interior",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "interior",
      styles: ["modern", "luxury"],
      budgetRange: "₹50L - ₹70L",
      duration: "12 weeks",
      area: "1800 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Interior1,
      afterImage: Interior1,
      additionalImages: [Interior1],
      description: "Sleek and sophisticated modern apartment with high-end finishes.",
      fullDescription: "This luxury apartment features an open floor plan, floor-to-ceiling windows, and premium materials throughout, creating a seamless blend of comfort and contemporary design.",
      challenges: [
        "Creating a cohesive design across all living spaces",
        "Sourcing high-end materials and finishes",
        "Maximizing natural light in all rooms"
      ],
      client: {
        name: "Rahul Kapoor",
        role: "Tech Entrepreneur",
        avatar: "https://randomuser.me/api/portraits/men/72.jpg",
        testimonial: "The design perfectly captures our vision of modern luxury. Every detail was thoughtfully considered."
      }
    },
    {
      id: 501,
      title: "Scandinavian Inspired Home",
      location: "Gachibowli, Hyderabad, India",
      roomType: "interior",
      styles: ["scandinavian", "minimalist"],
      budgetRange: "₹35L - ₹45L",
      duration: "10 weeks",
      area: "1600 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Interior2,
      afterImage: Interior2,
      additionalImages: [Interior2],
      description: "Light-filled home with clean lines and natural materials.",
      fullDescription: "Featuring a neutral color palette, natural wood accents, and functional furniture, this Scandinavian-inspired interior creates a warm and inviting atmosphere.",
      challenges: [
        "Balancing minimalism with functionality",
        "Sourcing authentic Scandinavian furniture",
        "Creating sufficient storage while maintaining clean lines"
      ],
      client: {
        name: "Priya Nair",
        role: "Graphic Designer",
        avatar: "https://randomuser.me/api/portraits/women/73.jpg",
        testimonial: "The space feels so peaceful and uncluttered. It's exactly the minimalist aesthetic we were hoping for."
      }
    },
    {
      id: 502,
      title: "Industrial Loft Style Apartment",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "interior",
      styles: ["industrial", "modern"],
      budgetRange: "₹40L - ₹55L",
      duration: "14 weeks",
      area: "2000 sq ft",
      teamSize: "6 designers",
      rating: 4,
      beforeImage: Interior3,
      afterImage: Interior3,
      additionalImages: [Interior3],
      description: "Urban loft with exposed brick, metal accents, and open spaces.",
      fullDescription: "This industrial-style apartment combines raw materials like exposed concrete and steel with warm wood tones and soft textiles for a balanced, edgy look.",
      challenges: [
        "Softening the industrial aesthetic for comfort",
        "Managing acoustics in open spaces",
        "Ensuring proper lighting for the industrial theme"
      ],
      client: {
        name: "Vikram Malhotra",
        role: "Architect",
        avatar: "https://randomuser.me/api/portraits/men/74.jpg",
        testimonial: "The design perfectly balances industrial elements with comfort. The space has so much character!"
      }
    },
    {
      id: 503,
      title: "Coastal Retreat Interior",
      location: "Visakhapatnam, Andhra Pradesh, India",
      roomType: "interior",
      styles: ["coastal", "light-filled"],
      budgetRange: "₹30L - ₹42L",
      duration: "9 weeks",
      area: "1700 sq ft",
      teamSize: "5 designers",
      rating: 5,
      beforeImage: Interior4,
      afterImage: Interior4,
      additionalImages: [Interior4],
      description: "Beach-inspired home with a light, airy feel and natural textures.",
      fullDescription: "This coastal retreat features a soothing color palette of blues and whites, natural materials, and plenty of natural light, creating a relaxed, vacation-like atmosphere throughout the home.",
      challenges: [
        "Creating a beachy feel in an urban setting",
        "Selecting durable, family-friendly fabrics",
        "Maximizing natural light in all rooms"
      ],
      client: {
        name: "Ananya Reddy",
        role: "Marine Biologist",
        avatar: "https://randomuser.me/api/portraits/women/75.jpg",
        testimonial: "Coming home feels like a beach vacation every day. The design is both beautiful and practical for our family."
      }
    },
    {
      id: 504,
      title: "Modern Farmhouse Home",
      location: "Secunderabad, Telangana, India",
      roomType: "interior",
      styles: ["farmhouse", "modern"],
      budgetRange: "₹45L - ₹60L",
      duration: "16 weeks",
      area: "2200 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Interior5,
      afterImage: Interior5,
      additionalImages: [Interior5],
      description: "Rustic charm meets modern elegance in this farmhouse-inspired home.",
      fullDescription: "Featuring shiplap walls, barn doors, and a neutral color palette with black accents, this modern farmhouse design combines cozy textures with clean lines for a timeless look.",
      challenges: [
        "Balancing rustic elements with modern design",
        "Sourcing authentic reclaimed materials",
        "Creating a cohesive flow between spaces"
      ],
      client: {
        name: "Rohan and Neha Sharma",
        role: "Restaurant Owners",
        avatar: "https://randomuser.me/api/portraits/men/76.jpg",
        testimonial: "The design perfectly captures the farmhouse aesthetic we love while still feeling fresh and modern."
      }
    },
    {
      id: 505,
      title: "Minimalist Japandi Interior",
      location: "Hitech City, Hyderabad, India",
      roomType: "interior",
      styles: ["japandi", "minimalist"],
      budgetRange: "₹38L - ₹50L",
      duration: "11 weeks",
      area: "1650 sq ft",
      teamSize: "5 designers",
      rating: 4,
      beforeImage: Interior6,
      afterImage: Interior6,
      additionalImages: [Interior6],
      description: "Harmonious blend of Japanese and Scandinavian design principles.",
      fullDescription: "This Japandi interior combines the minimalism of Scandinavian design with the elegance of Japanese aesthetics, featuring clean lines, natural materials, and a muted color palette.",
      challenges: [
        "Achieving the perfect balance between Japanese and Scandinavian elements",
        "Sourcing authentic materials",
        "Creating a sense of tranquility in a busy urban setting"
      ],
      client: {
        name: "Aarav Mehta",
        role: "Yoga Instructor",
        avatar: "https://randomuser.me/api/portraits/men/77.jpg",
        testimonial: "The space has such a peaceful, grounding energy. It's the perfect sanctuary from the city."
      }
    },
    {
      id: 506,
      title: "Bohemian Eclectic Home",
      location: "Madhapur, Hyderabad, India",
      roomType: "interior",
      styles: ["bohemian", "eclectic"],
      budgetRange: "₹32L - ₹45L",
      duration: "13 weeks",
      area: "1750 sq ft",
      teamSize: "5 designers",
      rating: 4,
      beforeImage: Interior7,
      afterImage: Interior7,
      additionalImages: [Interior7],
      description: "Vibrant and artistic home with global influences and rich textures.",
      fullDescription: "This bohemian-inspired interior features a mix of patterns, textures, and cultural elements, creating a warm, inviting space full of personality and charm.",
      challenges: [
        "Balancing bold patterns and colors",
        "Creating cohesion with diverse elements",
        "Ensuring the space remains functional for daily living"
      ],
      client: {
        name: "Maya and Raj Patel",
        role: "Travel Bloggers",
        avatar: "https://randomuser.me/api/portraits/women/78.jpg",
        testimonial: "The design perfectly reflects our love for travel and collecting art from around the world. Every piece tells a story."
      }
    },
    {
      id: 507,
      title: "Mid-Century Modern Home",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "interior",
      styles: ["mid-century", "modern"],
      budgetRange: "₹48L - ₹65L",
      duration: "15 weeks",
      area: "2100 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Interior8,
      afterImage: Interior8,
      additionalImages: [Interior8],
      description: "Retro-inspired home with clean lines and organic shapes.",
      fullDescription: "This mid-century modern interior features iconic furniture pieces, warm wood tones, and geometric patterns, creating a timeless and sophisticated living space.",
      challenges: [
        "Finding authentic mid-century pieces",
        "Balancing retro and modern elements",
        "Creating a cohesive color scheme throughout the home"
      ],
      client: {
        name: "Anil and Sunita Khanna",
        role: "Vintage Collectors",
        avatar: "https://randomuser.me/api/portraits/men/79.jpg",
        testimonial: "The design perfectly showcases our vintage furniture collection while still feeling fresh and contemporary."
      }
    },
    {
      id: 508,
      title: "Contemporary Luxury Penthouse",
      location: "Gachibowli, Hyderabad, India",
      roomType: "interior",
      styles: ["contemporary", "luxury"],
      budgetRange: "₹70L - ₹90L",
      duration: "18 weeks",
      area: "2800 sq ft",
      teamSize: "7 designers",
      rating: 5,
      beforeImage: Interior9,
      afterImage: Interior9,
      additionalImages: [Interior9],
      description: "Sleek and sophisticated penthouse with panoramic city views.",
      fullDescription: "This contemporary penthouse features high-end finishes, custom millwork, and floor-to-ceiling windows that showcase the stunning city skyline, creating a luxurious urban retreat.",
      challenges: [
        "Maximizing the views from every room",
        "Creating a sense of warmth in a high-rise setting",
        "Selecting statement pieces that complement the architecture"
      ],
      client: {
        name: "Rahul and Priya Malhotra",
        role: "Corporate Executives",
        avatar: "https://randomuser.me/api/portraits/women/80.jpg",
        testimonial: "The design perfectly balances luxury and comfort. We love coming home to this beautiful space every day."
      }
    },
    {
      id: 509,
      title: "Rustic Mountain Retreat",
      location: "Anantagiri Hills, Telangana, India",
      roomType: "interior",
      styles: ["rustic", "mountain"],
      budgetRange: "₹55L - ₹75L",
      duration: "20 weeks",
      area: "2500 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Interior10,
      afterImage: Interior10,
      additionalImages: [Interior10],
      description: "Cozy mountain home with natural materials and warm textures.",
      fullDescription: "This rustic retreat features exposed wood beams, stone accents, and a massive stone fireplace, creating a warm and inviting atmosphere perfect for mountain living.",
      challenges: [
        "Sourcing local, natural materials",
        "Ensuring the home is energy efficient",
        "Creating a design that complements the surrounding landscape"
      ],
      client: {
        name: "Vikram and Anjali Reddy",
        role: "Nature Resort Owners",
        avatar: "https://randomuser.me/api/portraits/men/81.jpg",
        testimonial: "The design perfectly captures the essence of mountain living while providing all the modern comforts we need."
      }
    },
    {
      id: 510,
      title: "Modern Mediterranean Villa",
      location: "Banjara Hills, Hyderabad, India",
      roomType: "interior",
      styles: ["mediterranean", "modern"],
      budgetRange: "₹65L - ₹85L",
      duration: "22 weeks",
      area: "3000 sq ft",
      teamSize: "7 designers",
      rating: 5,
      beforeImage: Interior11,
      afterImage: Interior11,
      additionalImages: [Interior11],
      description: "Elegant villa with Mediterranean influences and modern amenities.",
      fullDescription: "This modern Mediterranean home features arched doorways, terracotta tiles, and wrought-iron accents, combining old-world charm with contemporary design elements.",
      challenges: [
        "Blending traditional Mediterranean elements with modern design",
        "Creating indoor-outdoor flow",
        "Selecting materials that can withstand the local climate"
      ],
      client: {
        name: "Rajiv and Meera Kapoor",
        role: "Business Owners",
        avatar: "https://randomuser.me/api/portraits/women/82.jpg",
        testimonial: "The design transports us to the Mediterranean while still feeling perfectly at home in Hyderabad. It's our own private retreat."
      }
    },
    {
      id: 511,
      title: "Art Deco Inspired Apartment",
      location: "Jubilee Hills, Hyderabad, India",
      roomType: "interior",
      styles: ["art-deco", "glamorous"],
      budgetRange: "₹60L - ₹80L",
      duration: "16 weeks",
      area: "2400 sq ft",
      teamSize: "6 designers",
      rating: 5,
      beforeImage: Interior12,
      afterImage: Interior12,
      additionalImages: [Interior12],
      description: "Opulent Art Deco inspired home with geometric patterns and luxurious materials.",
      fullDescription: "This Art Deco interior features rich jewel tones, geometric patterns, and luxurious materials like velvet and brass, creating a sense of drama and sophistication throughout the home.",
      challenges: [
        "Sourcing authentic Art Deco elements",
        "Balancing bold patterns with livability",
        "Creating a cohesive design that flows through all rooms"
      ],
      client: {
        name: "Aditya and Naina Singh",
        role: "Art Collectors",
        avatar: "https://randomuser.me/api/portraits/men/83.jpg",
        testimonial: "The design is a true work of art that perfectly showcases our collection. Every detail is exquisite."
      }
    },
    // Kids Room Projects
    {
      id: 600,
      title: 'Magical Forest Kids Room',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'kids',
      styles: ['themed', 'playful'],
      budgetRange: '₹3.5L - ₹5L',
      duration: '6 weeks',
      area: '180 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Kids1,
      afterImage: Kids1,
      additionalImages: [Kids1],
      description: 'Enchanted forest themed room with custom treehouse bed',
      fullDescription: 'This magical forest themed room features a custom-built treehouse bed, hand-painted wall murals of enchanted trees and animals, and soft, nature-inspired colors. The design includes ample storage for toys and books, a dedicated play area, and night-sky ceiling lighting.',
      challenges: 'Creating a cohesive forest theme that would grow with the child',
      client: {
        name: 'Ananya & Vikram R.',
        testimonial: 'Our daughter absolutely adores her new room! The treehouse bed is her favorite spot.'
      }
    },
    {
      id: 601,
      title: 'Space Explorer Bedroom',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'kids',
      styles: ['modern', 'themed'],
      budgetRange: '₹4.2L - ₹5.8L',
      duration: '7 weeks',
      area: '200 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Kids2,
      afterImage: Kids2,
      additionalImages: [Kids2],
      description: 'Interactive space-themed bedroom with glowing planets',
      fullDescription: 'This space-themed bedroom features a custom spaceship bed, glow-in-the-dark ceiling stars, and interactive wall decals of the solar system. The room includes a study nook designed like a mission control center and ample storage for toys and books.',
      challenges: 'Balancing educational elements with playful design',
      client: {
        name: 'Neha & Arjun K.',
        testimonial: 'Our son is obsessed with space and this room is beyond his wildest dreams!'
      }
    },
    {
      id: 602,
      title: 'Princess Castle Retreat',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'kids',
      styles: ['classic', 'elegant'],
      budgetRange: '₹5L - ₹7L',
      duration: '8 weeks',
      area: '220 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Kids3,
      afterImage: Kids3,
      additionalImages: [Kids3],
      description: 'Fairytale castle bedroom with canopy bed',
      fullDescription: 'This fairytale castle bedroom features a custom four-poster canopy bed with flowing curtains, a reading nook in a castle turret, and hand-painted murals of storybook scenes. The design includes a dress-up corner and plenty of hidden storage.',
      challenges: 'Creating an elegant princess theme that won\'t feel dated',
      client: {
        name: 'Pooja & Rajesh M.',
        testimonial: 'Our daughter feels like royalty in her new room. The attention to detail is amazing!'
      }
    },
    {
      id: 603,
      title: 'Adventure Sports Room',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'kids',
      styles: ['sporty', 'modern'],
      budgetRange: '₹4.5L - ₹6L',
      duration: '6 weeks',
      area: '190 sq ft',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Kids4,
      afterImage: Kids4,
      additionalImages: [Kids4],
      description: 'Energetic sports-themed room with climbing wall',
      fullDescription: 'This active kids room features a climbing wall, basketball hoop, and sports-themed decor. The design includes team color accents, trophy display shelves, and durable, easy-to-clean surfaces. The bed is designed like a stadium with built-in storage.',
      challenges: 'Ensuring safety while incorporating active elements',
      client: {
        name: 'Rahul & Meena S.',
        testimonial: 'Our son never wants to leave his room now! The climbing wall was a brilliant addition.'
      }
    },
    {
      id: 604,
      title: 'Underwater Wonderland',
      location: 'Kondapur, Hyderabad, India',
      roomType: 'kids',
      styles: ['themed', 'colorful'],
      budgetRange: '₹4L - ₹5.5L',
      duration: '7 weeks',
      area: '185 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Kids5,
      afterImage: Kids5,
      additionalImages: [Kids5],
      description: 'Ocean-themed bedroom with 3D wall art',
      fullDescription: 'Dive into this underwater paradise featuring 3D wall art of coral reefs, a shipwreck bed frame, and hanging jellyfish light fixtures. The design includes wave-patterned carpeting, a reading nook shaped like a submarine, and glow-in-the-dark starfish and bubbles on the ceiling.',
      challenges: 'Creating depth and movement in the underwater theme',
      client: {
        name: 'Anjali & Sanjay P.',
        testimonial: 'The room is absolutely magical! Our daughter loves spotting new sea creatures in the murals.'
      }
    },
    {
      id: 605,
      title: 'Superhero Training Academy',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'kids',
      styles: ['themed', 'modern'],
      budgetRange: '₹4.8L - ₹6.5L',
      duration: '8 weeks',
      area: '210 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Kids6,
      afterImage: Kids6,
      additionalImages: [Kids6],
      description: 'Action-packed superhero themed bedroom',
      fullDescription: 'This dynamic bedroom transforms into a superhero headquarters with cityscape wall murals, a bed designed like a superhero vehicle, and custom wall decals of favorite heroes. The room includes a costume display area, a reading nook with comic book storage, and LED accent lighting.',
      challenges: 'Creating a gender-neutral superhero theme',
      client: {
        name: 'Priya & Rohan K.',
        testimonial: 'Our son absolutely loves his superhero room! The attention to detail is incredible.'
      }
    },
    {
      id: 606,
      title: 'Butterfly Garden Room',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'kids',
      styles: ['whimsical', 'nature-inspired'],
      budgetRange: '₹3.8L - ₹5.2L',
      duration: '6 weeks',
      area: '175 sq ft',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Kids7,
      afterImage: Kids7,
      additionalImages: [Kids7],
      description: 'Whimsical butterfly and garden themed bedroom',
      fullDescription: 'This enchanting bedroom features a flower-shaped bed, 3D butterfly wall art, and a pastel color palette. The design includes a reading nook under a flower canopy, built-in bookshelves shaped like trees, and glow-in-the-dark fireflies on the ceiling.',
      challenges: 'Creating a cohesive garden theme that works year-round',
      client: {
        name: 'Divya & Arvind P.',
        testimonial: 'The room is like something out of a storybook! Our daughter is delighted.'
      }
    },
    {
      id: 607,
      title: 'Race Car Garage',
      location: 'Kukatpally, Hyderabad, India',
      roomType: 'kids',
      styles: ['themed', 'modern'],
      budgetRange: '₹4.5L - ₹6L',
      duration: '7 weeks',
      area: '195 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Kids8,
      afterImage: Kids8,
      additionalImages: [Kids8],
      description: 'Race car themed bedroom with garage bed',
      fullDescription: 'Vroom into this race car themed bedroom featuring a custom race car bed, checkered flag accents, and a racetrack rug. The design includes a pit stop reading nook, trophy display shelves, and wall decals of racing scenes. The room also features LED strip lighting for a race track effect.',
      challenges: 'Balancing the race car theme with functional storage',
      client: {
        name: 'Sneha & Ravi T.',
        testimonial: 'Our son is over the moon with his new race car room! The attention to detail is amazing.'
      }
    },
    {
      id: 608,
      title: 'Dinosaur Discovery Room',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'kids',
      styles: ['educational', 'themed'],
      budgetRange: '₹4.2L - ₹5.7L',
      duration: '7 weeks',
      area: '200 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Kids9,
      afterImage: Kids9,
      additionalImages: [Kids9],
      description: 'Prehistoric dinosaur adventure bedroom',
      fullDescription: 'Journey back in time with this dinosaur-themed bedroom featuring a volcano bed, 3D dinosaur wall decals, and a fossil dig area. The design includes educational elements about different dinosaur species, a reading nook in a cave, and glow-in-the-dark stars with constellation patterns.',
      challenges: 'Making the dinosaur theme both fun and educational',
      client: {
        name: 'Anita & Sameer K.',
        testimonial: 'Our little paleontologist is thrilled with his new room! The educational elements are a bonus.'
      }
    },
    {
      id: 609,
      title: 'Fairy Tale Cottage',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'kids',
      styles: ['whimsical', 'storybook'],
      budgetRange: '₹5L - ₹6.5L',
      duration: '8 weeks',
      area: '210 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Kids10,
      afterImage: Kids10,
      additionalImages: [Kids10],
      description: 'Enchanted cottage themed bedroom',
      fullDescription: 'Step into a storybook with this enchanted cottage bedroom featuring a thatched roof bed, mushroom-shaped seating, and twinkling fairy lights. The design includes a reading nook with a flower-shaped canopy, hidden storage in tree stumps, and hand-painted murals of magical creatures.',
      challenges: 'Creating a cohesive fairy tale theme',
      client: {
        name: 'Meera & Aditya R.',
        testimonial: 'The room is absolutely magical! Our daughter loves having her own fairy tale cottage.'
      }
    },
    {
      id: 610,
      title: 'Space Station Bedroom',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'kids',
      styles: ['futuristic', 'modern'],
      budgetRange: '₹4.8L - ₹6.2L',
      duration: '7 weeks',
      area: '205 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Kids11,
      afterImage: Kids11,
      additionalImages: [Kids11],
      description: 'Futuristic space station themed room',
      fullDescription: 'Blast off to this futuristic space station bedroom featuring a spaceship bed with LED lighting, a star projector, and interactive wall panels. The design includes a study area that looks like a mission control center, floating planet decorations, and a dark color scheme with neon accents.',
      challenges: 'Creating a futuristic look that won\'t feel dated',
      client: {
        name: 'Neha & Vikram S.',
        testimonial: 'Our son is obsessed with space and this room is perfect for his imagination!'
      }
    },
    {
      id: 611,
      title: 'Jungle Safari Adventure',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'kids',
      styles: ['adventure', 'nature-inspired'],
      budgetRange: '₹4.5L - ₹6L',
      duration: '7 weeks',
      area: '195 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Kids12,
      afterImage: Kids12,
      additionalImages: [Kids12],
      description: 'Wild jungle safari themed bedroom',
      fullDescription: 'Embark on a jungle adventure with this safari-themed bedroom featuring a tent bed, 3D animal wall art, and a rope bridge bookshelf. The design includes a reading nook in a safari jeep, animal print accents, and a world map wall decal to track dream destinations.',
      challenges: 'Creating an immersive jungle experience',
      client: {
        name: 'Priyanka & Rakesh M.',
        testimonial: 'The room is absolutely stunning! Our son loves his jungle adventure theme.'
      }
    },
    // Office Interior Projects
    {
      id: 700,
      title: 'Modern Corporate Headquarters',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'office',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹25L - ₹35L',
      duration: '12 weeks',
      area: '5000 sq ft',
      teamSize: '8 designers',
      rating: 5,
      beforeImage: Office1,
      afterImage: Office1,
      additionalImages: [Office1],
      description: 'Sleek and sophisticated corporate workspace',
      fullDescription: 'This modern corporate headquarters features an open-plan layout with sleek workstations, glass-walled meeting rooms, and a sophisticated color palette of neutrals with strategic pops of color. The design emphasizes natural light, with floor-to-ceiling windows and an open central atrium. The space includes collaborative zones, quiet work areas, and a stunning executive floor with premium finishes.',
      challenges: 'Creating distinct zones within an open-plan layout',
      client: {
        name: 'TechNova Solutions',
        testimonial: 'The new office has transformed our workplace culture. The team is more collaborative and productive than ever.'
      }
    },
    {
      id: 701,
      title: 'Creative Agency Workspace',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'office',
      styles: ['industrial', 'eclectic'],
      budgetRange: '₹18L - ₹25L',
      duration: '10 weeks',
      area: '3500 sq ft',
      teamSize: '6 designers',
      rating: 5,
      beforeImage: Office2,
      afterImage: Office2,
      additionalImages: [Office2],
      description: 'Vibrant and inspiring creative space',
      fullDescription: 'This creative agency workspace combines industrial elements with vibrant, artistic touches. Exposed ceilings, concrete floors, and metal accents are balanced with colorful furniture, custom wall murals, and unique lighting fixtures. The space includes flexible work areas, a presentation zone, and a casual lounge for brainstorming sessions.',
      challenges: 'Balancing industrial aesthetic with comfort',
      client: {
        name: 'PixelCraft Studios',
        testimonial: 'The design perfectly captures our creative spirit. Our team loves coming to work every day!'
      }
    },
    {
      id: 702,
      title: 'Executive Boardroom Suite',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'office',
      styles: ['luxury', 'contemporary'],
      budgetRange: '₹12L - ₹18L',
      duration: '8 weeks',
      area: '1200 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Office3,
      afterImage: Office3,
      additionalImages: [Office3],
      description: 'Luxurious boardroom for high-stakes meetings',
      fullDescription: 'This executive boardroom suite features a custom-made conference table, premium leather seating, and state-of-the-art audiovisual technology. The design includes soundproof walls, smart lighting controls, and a sophisticated color scheme of deep blues and warm woods. A dedicated lounge area provides space for casual discussions and pre-meeting gatherings.',
      challenges: 'Integrating advanced technology seamlessly',
      client: {
        name: 'Global Ventures Inc.',
        testimonial: 'The boardroom makes a powerful first impression on our clients. The attention to detail is exceptional.'
      }
    },
    {
      id: 703,
      title: 'Startup Incubator Space',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'office',
      styles: ['modern', 'collaborative'],
      budgetRange: '₹30L - ₹40L',
      duration: '14 weeks',
      area: '6000 sq ft',
      teamSize: '7 designers',
      rating: 4,
      beforeImage: Office4,
      afterImage: Office4,
      additionalImages: [Office4],
      description: 'Flexible workspace for growing startups',
      fullDescription: 'This startup incubator features a mix of private offices, hot desks, and collaborative zones to accommodate businesses at various stages. The design includes writable walls, modular furniture, and plenty of natural light. Common areas include a café, phone booths for private calls, and event space for networking and presentations.',
      challenges: 'Creating flexible spaces for diverse needs',
      client: {
        name: 'LaunchPad Innovations',
        testimonial: 'The space has been instrumental in fostering collaboration among our startups. The design encourages interaction while providing necessary privacy.'
      }
    },
    {
      id: 704,
      title: 'Wellness-Focused Workspace',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'office',
      styles: ['biophilic', 'minimalist'],
      budgetRange: '₹22L - ₹32L',
      duration: '11 weeks',
      area: '4500 sq ft',
      teamSize: '6 designers',
      rating: 5,
      beforeImage: Office5,
      afterImage: Office5,
      additionalImages: [Office5],
      description: 'Health-conscious office design',
      fullDescription: 'This wellness-focused workspace prioritizes employee health with standing desks, ergonomic seating, and abundant natural light. The design incorporates biophilic elements like living walls, natural materials, and a color palette inspired by nature. The space includes a meditation room, fitness area, and healthy snack station to promote work-life balance.',
      challenges: 'Integrating wellness features without sacrificing functionality',
      client: {
        name: 'Vitality Health',
        testimonial: 'Our employees are healthier and more productive since moving to this space. The design truly supports wellbeing.'
      }
    },
    {
      id: 705,
      title: 'Tech Company Office',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'office',
      styles: ['modern', 'tech-inspired'],
      budgetRange: '₹35L - ₹45L',
      duration: '15 weeks',
      area: '7000 sq ft',
      teamSize: '8 designers',
      rating: 5,
      beforeImage: Office6,
      afterImage: Office6,
      additionalImages: [Office6],
      description: 'Innovative workspace for tech professionals',
      fullDescription: 'This cutting-edge tech office features an open layout with modular workstations, high-tech conference rooms, and creative collaboration zones. The design includes interactive digital displays, smart lighting, and sound-masking technology. A central hub offers gaming areas, a café, and relaxation pods to support the team\'s creative process.',
      challenges: 'Balancing high-tech features with human-centered design',
      client: {
        name: 'Nexus Technologies',
        testimonial: 'The office perfectly reflects our innovative culture. It\'s been a game-changer for attracting top talent.'
      }
    },
    {
      id: 706,
      title: 'Legal Firm Office',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'office',
      styles: ['traditional', 'elegant'],
      budgetRange: '₹28L - ₹38L',
      duration: '13 weeks',
      area: '5500 sq ft',
      teamSize: '7 designers',
      rating: 5,
      beforeImage: Office7,
      afterImage: Office7,
      additionalImages: [Office7],
      description: 'Prestigious law firm headquarters',
      fullDescription: 'This sophisticated legal office combines traditional elements with modern functionality. Rich wood paneling, leather furnishings, and a neutral color palette create an atmosphere of professionalism and trust. The design includes private offices, a law library, client meeting rooms, and a spacious reception area that makes a powerful first impression.',
      challenges: 'Modernizing traditional law firm aesthetics',
      client: {
        name: 'Chambers & Associates',
        testimonial: 'The design perfectly balances professionalism with approachability. Our clients are consistently impressed.'
      }
    },
    {
      id: 707,
      title: 'Co-Working Space',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'office',
      styles: ['eclectic', 'modern'],
      budgetRange: '₹40L - ₹50L',
      duration: '16 weeks',
      area: '8000 sq ft',
      teamSize: '9 designers',
      rating: 5,
      beforeImage: Office8,
      afterImage: Office8,
      additionalImages: [Office8],
      description: 'Vibrant co-working community',
      fullDescription: 'This dynamic co-working space offers a variety of work environments, from private offices to open lounges. The design features bold colors, flexible furniture arrangements, and abundant natural light. Amenities include meeting rooms, phone booths, a café, and event space to foster community and collaboration among members.',
      challenges: 'Creating distinct zones within a large open space',
      client: {
        name: 'WorkHub Collective',
        testimonial: 'The space has become a thriving community. Members love the variety of workspaces and the energy of the design.'
      }
    },
    {
      id: 708,
      title: 'Financial Services Office',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'office',
      styles: ['contemporary', 'professional'],
      budgetRange: '₹20L - ₹30L',
      duration: '10 weeks',
      area: '4000 sq ft',
      teamSize: '5 designers',
      rating: 4,
      beforeImage: Office9,
      afterImage: Office9,
      additionalImages: [Office9],
      description: 'Sleek and professional financial workspace',
      fullDescription: 'This financial services office features a clean, professional aesthetic with a sophisticated color palette of blues and grays. The design includes private offices for client meetings, an open work area for the team, and a welcoming reception area. High-end finishes and strategic lighting create an atmosphere of trust and reliability.',
      challenges: 'Balancing security needs with an open feel',
      client: {
        name: 'Summit Financial Group',
        testimonial: 'The office projects exactly the right image for our firm. Clients consistently comment on the professional yet welcoming atmosphere.'
      }
    },
    {
      id: 709,
      title: 'Marketing Agency Office',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'office',
      styles: ['creative', 'eclectic'],
      budgetRange: '₹18L - ₹25L',
      duration: '9 weeks',
      area: '3500 sq ft',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Office10,
      afterImage: Office10,
      additionalImages: [Office10],
      description: 'Energetic and creative workspace',
      fullDescription: 'This marketing agency office bursts with creativity, featuring bold colors, unique artwork, and flexible workspaces. The design includes a central collaboration hub, quiet zones for focused work, and a studio space for photo and video shoots. Whiteboard walls and writable surfaces encourage brainstorming and idea sharing.',
      challenges: 'Creating a space that inspires creativity',
      client: {
        name: 'BrandSpark Marketing',
        testimonial: 'The office perfectly captures our creative energy. It\'s become a selling point when attracting new clients and talent.'
      }
    },
    {
      id: 710,
      title: 'Architecture Studio',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'office',
      styles: ['industrial', 'minimalist'],
      budgetRange: '₹22L - ₹32L',
      duration: '12 weeks',
      area: '5000 sq ft',
      teamSize: '6 designers',
      rating: 5,
      beforeImage: Office11,
      afterImage: Office11,
      additionalImages: [Office11],
      description: 'Inspiring space for creative architects',
      fullDescription: 'This architecture studio features an open, loft-like space with exposed ceilings and polished concrete floors. Large worktables provide ample space for drafting and model-making, while a materials library showcases samples and finishes. The design includes a presentation area with a large-format printer and a gallery wall to display completed projects.',
      challenges: 'Creating functional workspaces for large-format work',
      client: {
        name: 'Horizon Architects',
        testimonial: 'The studio perfectly supports our creative process. The space is both functional and inspiring.'
      }
    },
    {
      id: 711,
      title: 'Executive Office Suite',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'office',
      styles: ['luxury', 'contemporary'],
      budgetRange: '₹15L - ₹22L',
      duration: '10 weeks',
      area: '2500 sq ft',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Office12,
      afterImage: Office12,
      additionalImages: [Office12],
      description: 'Prestigious C-suite office space',
      fullDescription: 'This executive office suite combines luxury and functionality with custom millwork, premium materials, and state-of-the-art technology. The design includes a private office, executive conference room, lounge area, and assistant\'s workstation. A sophisticated color palette of rich woods, deep blues, and metallic accents creates an atmosphere of success and stability.',
      challenges: 'Balancing formal and approachable aesthetics',
      client: {
        name: 'OmniCorp Industries',
        testimonial: 'The executive suite makes a powerful statement about our company. It\'s the perfect space for high-level meetings and decision-making.'
      }
    },
    // Living Room Projects
    {
      id: 800,
      title: 'Elegant Contemporary Living Space',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'living-room',
      styles: ['contemporary', 'luxury'],
      budgetRange: '₹15L - ₹22L',
      duration: '8 weeks',
      area: '450 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Living1,
      afterImage: Living1,
      additionalImages: [Living1],
      description: 'Sophisticated living room with modern elegance',
      fullDescription: 'This elegant contemporary living space features a harmonious blend of neutral tones with strategic pops of color. The design includes custom-built entertainment units, plush sectional seating, and statement lighting. Large windows allow for abundant natural light, while motorized window treatments offer privacy when needed. The space is both sophisticated and inviting, perfect for both entertaining and family relaxation.',
      challenges: 'Creating a cohesive look with an open floor plan',
      client: {
        name: 'The Reddy Family',
        testimonial: 'Our living room has become the heart of our home. The design is both beautiful and functional for our family of four.'
      }
    },
    {
      id: 801,
      title: 'Modern Minimalist Lounge',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'living-room',
      styles: ['minimalist', 'modern'],
      budgetRange: '₹12L - ₹18L',
      duration: '6 weeks',
      area: '380 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Living2,
      afterImage: Living2,
      additionalImages: [Living2],
      description: 'Clean-lined living space with a minimalist aesthetic',
      fullDescription: 'This modern minimalist living room features clean lines, a muted color palette, and uncluttered spaces. The design focuses on functionality and simplicity, with built-in storage solutions and multi-functional furniture. Large windows provide natural light, while carefully selected decor pieces add personality without overwhelming the space. The result is a calming, sophisticated environment that promotes relaxation and clarity.',
      challenges: 'Maintaining warmth in a minimalist design',
      client: {
        name: 'The Patel Family',
        testimonial: 'The minimalist design has transformed how we use our living space. It feels so much more open and peaceful now.'
      }
    },
    {
      id: 802,
      title: 'Luxury Classic Drawing Room',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'living-room',
      styles: ['classic', 'luxury'],
      budgetRange: '₹25L - ₹35L',
      duration: '10 weeks',
      area: '550 sq ft',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Living3,
      afterImage: Living3,
      additionalImages: [Living3],
      description: 'Opulent drawing room with timeless elegance',
      fullDescription: 'This luxurious classic drawing room exudes timeless elegance with its rich wood paneling, intricate moldings, and sophisticated furnishings. The design features a neutral color palette with gold and jewel-tone accents, plush upholstered furniture, and custom drapery. A statement chandelier serves as the focal point, while carefully curated art pieces complete the refined aesthetic. The space is designed for both grand entertaining and intimate gatherings.',
      challenges: 'Balancing traditional elements with modern comfort',
      client: {
        name: 'The Khanna Family',
        testimonial: 'The drawing room is absolutely stunning. It has the perfect balance of traditional elegance and modern comfort.'
      }
    },
    {
      id: 803,
      title: 'Scandinavian-Inspired Living Area',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'living-room',
      styles: ['scandinavian', 'minimalist'],
      budgetRange: '₹10L - ₹15L',
      duration: '5 weeks',
      area: '400 sq ft',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Living4,
      afterImage: Living4,
      additionalImages: [Living4],
      description: 'Bright and airy Scandinavian living space',
      fullDescription: 'This Scandinavian-inspired living area features a light and airy aesthetic with natural wood accents, clean lines, and functional furniture. The design emphasizes natural light, with sheer window treatments and strategically placed mirrors to enhance brightness. A mix of textures in neutral tones creates warmth, while minimalist decor and indoor plants add life to the space. The result is a cozy yet uncluttered environment that promotes relaxation and togetherness.',
      challenges: 'Achieving coziness in a minimalist design',
      client: {
        name: 'The Nair Family',
        testimonial: 'We love how light and peaceful our living room feels now. The Scandinavian design is both beautiful and practical.'
      }
    },
    {
      id: 804,
      title: 'Modern Farmhouse Family Room',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'living-room',
      styles: ['farmhouse', 'modern'],
      budgetRange: '₹18L - ₹25L',
      duration: '7 weeks',
      area: '480 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Living5,
      afterImage: Living5,
      additionalImages: [Living5],
      description: 'Charming farmhouse-style family gathering space',
      fullDescription: 'This modern farmhouse living room combines rustic charm with contemporary comfort. The design features shiplap walls, a stone fireplace, and reclaimed wood accents. Plush, comfortable seating is arranged to encourage conversation, while a large area rug defines the space. The color palette of whites, warm woods, and soft neutrals creates a welcoming atmosphere. Built-in shelving provides both storage and display space for family photos and decor.',
      challenges: 'Mixing modern and rustic elements harmoniously',
      client: {
        name: 'The Sharma Family',
        testimonial: 'Our farmhouse living room is exactly what we envisioned. It\'s cozy, stylish, and perfect for our family gatherings.'
      }
    },
    {
      id: 805,
      title: 'Luxury Penthouse Lounge',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'living-room',
      styles: ['luxury', 'modern'],
      budgetRange: '₹35L - ₹45L',
      duration: '12 weeks',
      area: '650 sq ft',
      teamSize: '6 designers',
      rating: 5,
      beforeImage: Living6,
      afterImage: Living6,
      additionalImages: [Living6],
      description: 'Sophisticated penthouse living with panoramic views',
      fullDescription: 'This luxury penthouse lounge features floor-to-ceiling windows offering breathtaking city views. The design includes custom-designed furniture, premium materials, and high-end finishes. A sophisticated color palette of grays, whites, and metallic accents creates a glamorous yet comfortable space. The open layout flows seamlessly to an outdoor terrace, perfect for entertaining. State-of-the-art lighting and smart home technology enhance both functionality and ambiance.',
      challenges: 'Designing for both day and night functionality',
      client: {
        name: 'Mr. & Mrs. Malhotra',
        testimonial: 'The penthouse lounge is absolutely stunning. The design maximizes the views while creating an incredibly luxurious space for entertaining.'
      }
    },
    {
      id: 806,
      title: 'Bohemian Chic Living Space',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'living-room',
      styles: ['bohemian', 'eclectic'],
      budgetRange: '₹14L - ₹20L',
      duration: '6 weeks',
      area: '420 sq ft',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Living7,
      afterImage: Living7,
      additionalImages: [Living7],
      description: 'Eclectic and vibrant bohemian living area',
      fullDescription: 'This bohemian chic living space is a celebration of color, pattern, and texture. The design features layered rugs, mixed textiles, and an eclectic mix of furniture styles. Plants of various sizes add life to the space, while unique lighting fixtures create a warm glow. Comfortable floor seating and poufs encourage a relaxed atmosphere. The result is a personalized, globally-inspired space that feels collected over time.',
      challenges: 'Balancing vibrant colors and patterns',
      client: {
        name: 'The Kapoor Family',
        testimonial: 'Our living room is now full of life and personality. The bohemian design perfectly reflects our love for travel and color.'
      }
    },
    {
      id: 807,
      title: 'Modern Art Deco Lounge',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'living-room',
      styles: ['art-deco', 'modern'],
      budgetRange: '₹20L - ₹28L',
      duration: '8 weeks',
      area: '500 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Living8,
      afterImage: Living8,
      additionalImages: [Living8],
      description: 'Glamorous Art Deco-inspired living space',
      fullDescription: 'This modern Art Deco living room features bold geometric patterns, rich materials, and luxurious finishes. The design includes velvet upholstery, mirrored surfaces, and metallic accents in gold and brass. A dramatic color scheme of deep blues, emerald greens, and black creates a sophisticated backdrop. Custom furniture with curved silhouettes and geometric details completes the glamorous aesthetic. The space is designed to impress while maintaining comfort for everyday living.',
      challenges: 'Balancing bold design elements with livability',
      client: {
        name: 'The Mehra Family',
        testimonial: 'The Art Deco design is absolutely stunning. It\'s like living in a luxury boutique hotel, but still feels like home.'
      }
    },
    {
      id: 808,
      title: 'Coastal Retreat Living Room',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'living-room',
      styles: ['coastal', 'relaxed'],
      budgetRange: '₹15L - ₹22L',
      duration: '7 weeks',
      area: '460 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Living9,
      afterImage: Living9,
      additionalImages: [Living9],
      description: 'Serene coastal-inspired living space',
      fullDescription: 'This coastal retreat living room brings the beach house vibe to the city with its light, airy aesthetic. The design features a soothing color palette of whites, soft blues, and sandy neutrals. Natural textures like rattan, jute, and linen add warmth and interest. Large windows with sheer curtains allow for plenty of natural light, while nautical-inspired decor elements complete the theme. The result is a calm, relaxing space that feels like a permanent vacation.',
      challenges: 'Creating a coastal feel without being too thematic',
      client: {
        name: 'The Iyer Family',
        testimonial: 'Walking into our living room feels like a breath of fresh ocean air. The coastal design is so peaceful and inviting.'
      }
    },
    {
      id: 809,
      title: 'Industrial Loft Living Space',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'living-room',
      styles: ['industrial', 'modern'],
      budgetRange: '₹22L - ₹30L',
      duration: '9 weeks',
      area: '520 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Living10,
      afterImage: Living10,
      additionalImages: [Living10],
      description: 'Edgy industrial-style loft living area',
      fullDescription: 'This industrial loft living space features exposed brick walls, concrete floors, and visible ductwork for an authentic urban feel. The design includes a mix of leather and metal furniture, vintage industrial lighting, and reclaimed wood accents. A large, comfortable sectional provides ample seating, while a statement area rug helps define the space. The open layout flows seamlessly into the dining and kitchen areas, creating a modern, loft-like atmosphere.',
      challenges: 'Softening industrial elements for comfort',
      client: {
        name: 'Mr. & Mrs. Joshi',
        testimonial: 'The industrial design gives our home such a unique, sophisticated edge. It\'s the perfect blend of raw and refined.'
      }
    },
    {
      id: 810,
      title: 'Traditional Indian Living Room',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'living-room',
      styles: ['traditional', 'indian'],
      budgetRange: '₹18L - ₹25L',
      duration: '8 weeks',
      area: '480 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Living11,
      afterImage: Living11,
      additionalImages: [Living11],
      description: 'Elegant traditional Indian living space',
      fullDescription: 'This traditional Indian living room showcases the rich heritage of Indian design with a contemporary twist. The design features intricate wood carvings, handcrafted furniture, and luxurious textiles in vibrant colors. A beautiful jhoola swing adds a traditional touch, while modern amenities ensure comfort. The space is designed for both formal entertaining and family gatherings, with ample seating and a warm, inviting atmosphere.',
      challenges: 'Balancing traditional elements with modern living',
      client: {
        name: 'The Choudhary Family',
        testimonial: 'The traditional design honors our heritage while providing all the modern comforts. It\'s absolutely breathtaking.'
      }
    },
    {
      id: 811,
      title: 'Mid-Century Modern Lounge',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'living-room',
      styles: ['mid-century', 'modern'],
      budgetRange: '₹20L - ₹28L',
      duration: '7 weeks',
      area: '440 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Living12,
      afterImage: Living12,
      additionalImages: [Living12],
      description: 'Retro-inspired mid-century modern living space',
      fullDescription: 'This mid-century modern lounge features clean lines, organic curves, and a mix of natural and manufactured materials. The design includes iconic furniture pieces from the era, updated with contemporary fabrics and finishes. A warm wood accent wall adds texture, while a statement area rug ties the space together. Large windows provide plenty of natural light, highlighting the carefully curated collection of mid-century decor and art. The result is a timeless, sophisticated space with a retro vibe.',
      challenges: 'Finding authentic mid-century pieces',
      client: {
        name: 'The Mehta Family',
        testimonial: 'The mid-century design is both nostalgic and fresh. It\'s our favorite place to relax and entertain.'
      }
    },
    // Study Room Projects
    {
      id: 900,
      title: 'Modern Home Office Study',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'study',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹8L - ₹12L',
      duration: '6 weeks',
      area: '180 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Study1,
      afterImage: Study1,
      additionalImages: [Study1],
      description: 'Sleek and efficient home office study',
      fullDescription: 'This modern home office study features a clean, uncluttered design with ample workspace and smart storage solutions. The built-in wall unit includes open shelving for books and display items, along with closed cabinets for organized storage. A large window provides natural light, while task lighting ensures proper illumination for work. The neutral color scheme with wood accents creates a calm and focused environment perfect for productivity.',
      challenges: 'Maximizing storage in a compact space',
      client: {
        name: 'Mr. Rajesh Kumar',
        testimonial: 'My home office is now both functional and beautiful. The design helps me stay focused and organized.'
      }
    },
    {
      id: 901,
      title: 'Classic Wood-Paneled Library',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'study',
      styles: ['classic', 'traditional'],
      budgetRange: '₹15L - ₹22L',
      duration: '8 weeks',
      area: '250 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Study2,
      afterImage: Study2,
      additionalImages: [Study2],
      description: 'Elegant traditional study with rich wood finishes',
      fullDescription: 'This classic wood-paneled library features floor-to-ceiling bookshelves, a rolling library ladder, and a large executive desk. The rich walnut paneling and herringbone wood flooring create a warm, sophisticated atmosphere. Comfortable leather chairs and a reading nook with a bay window provide the perfect spots for reading and contemplation. Built-in lighting highlights the book collection while creating a cozy ambiance.',
      challenges: 'Balancing traditional aesthetics with modern functionality',
      client: {
        name: 'Dr. & Mrs. Sharma',
        testimonial: 'The study is our sanctuary. The classic design and attention to detail make it the perfect place to work and relax.'
      }
    },
    {
      id: 902,
      title: 'Contemporary Loft-Style Study',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'study',
      styles: ['industrial', 'modern'],
      budgetRange: '₹12L - ₹18L',
      duration: '7 weeks',
      area: '220 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Study3,
      afterImage: Study3,
      additionalImages: [Study3],
      description: 'Urban-inspired study with industrial elements',
      fullDescription: 'This contemporary loft-style study combines industrial elements with modern design. Exposed brick walls, metal accents, and concrete flooring create an urban vibe, while large windows flood the space with natural light. A custom-built floating desk spans one wall, providing ample workspace. Open shelving and a modular storage system keep the area organized. The space includes a comfortable reading corner with an Eames lounge chair for moments of relaxation.',
      challenges: 'Softening industrial elements for comfort',
      client: {
        name: 'Ms. Priya Malhotra',
        testimonial: 'The study has the perfect urban feel I was looking for. It\'s become my favorite spot in the apartment.'
      }
    },
    {
      id: 903,
      title: 'Minimalist Zen Study Nook',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'study',
      styles: ['minimalist', 'japanese'],
      budgetRange: '₹6L - ₹10L',
      duration: '4 weeks',
      area: '120 sq ft',
      teamSize: '2 designers',
      rating: 4,
      beforeImage: Study4,
      afterImage: Study4,
      additionalImages: [Study4],
      description: 'Tranquil minimalist study space',
      fullDescription: 'This Zen-inspired study nook creates a peaceful retreat for focused work and meditation. The design features clean lines, a built-in desk with hidden storage, and a tatami mat seating area. Natural materials like wood and paper create warmth, while sliding shoji screens allow for privacy. The minimalist approach eliminates distractions, helping to maintain focus and clarity of mind.',
      challenges: 'Creating functionality in a small space',
      client: {
        name: 'Mr. Arjun Patel',
        testimonial: 'The Zen study has transformed how I work. The peaceful environment helps me concentrate better than ever.'
      }
    },
    {
      id: 904,
      title: 'Luxury Executive Home Office',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'study',
      styles: ['luxury', 'modern'],
      budgetRange: '₹20L - ₹30L',
      duration: '10 weeks',
      area: '300 sq ft',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Study5,
      afterImage: Study5,
      additionalImages: [Study5],
      description: 'Sophisticated executive home office',
      fullDescription: 'This luxury executive home office features a custom-designed desk with a leather top, built-in cabinetry with glass-front displays, and a comfortable seating area for meetings. The rich wood paneling and coffered ceiling add architectural interest, while the color scheme of deep blues and warm woods creates a professional yet inviting atmosphere. State-of-the-art technology is seamlessly integrated throughout, including hidden wiring and motorized window treatments.',
      challenges: 'Integrating modern technology with classic design',
      client: {
        name: 'Mr. Vikram Mehta',
        testimonial: 'The executive office exceeds all my expectations. It\'s the perfect blend of professionalism and comfort.'
      }
    },
    {
      id: 905,
      title: 'Bohemian Creative Studio',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'study',
      styles: ['bohemian', 'eclectic'],
      budgetRange: '₹10L - ₹15L',
      duration: '5 weeks',
      area: '200 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Study6,
      afterImage: Study6,
      additionalImages: [Study6],
      description: 'Inspiring creative workspace',
      fullDescription: 'This bohemian-inspired creative studio is designed to inspire with its vibrant colors, mix of patterns, and eclectic decor. The space includes a large worktable for projects, a comfortable reading nook, and plenty of open shelving for art supplies and books. A mix of vintage and modern furniture creates an inviting atmosphere, while plants and textiles add warmth and texture. The room is designed to stimulate creativity while providing all the functionality needed for various artistic pursuits.',
      challenges: 'Balancing vibrant colors with functionality',
      client: {
        name: 'Ms. Ananya Reddy',
        testimonial: 'My creative studio is my happy place. The design fuels my creativity while keeping me organized.'
      }
    },
    {
      id: 906,
      title: 'Rustic Cabin Study',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'study',
      styles: ['rustic', 'cabin'],
      budgetRange: '₹14L - ₹20L',
      duration: '8 weeks',
      area: '240 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Study7,
      afterImage: Study7,
      additionalImages: [Study7],
      description: 'Cozy mountain-inspired study',
      fullDescription: 'This rustic cabin study brings the warmth of a mountain lodge into the home. Reclaimed wood paneling, exposed beams, and a stone fireplace create a cozy atmosphere. The custom-built desk features a live-edge wood top, while built-in bookshelves provide ample storage. A leather club chair by the fireplace offers the perfect spot for reading. The space is designed to feel like a retreat, with warm lighting and natural textures throughout.',
      challenges: 'Creating a cabin feel in an urban setting',
      client: {
        name: 'The Kapoor Family',
        testimonial: 'The study feels like our own private mountain retreat. It\'s the perfect escape from the city.'
      }
    },
    {
      id: 907,
      title: 'Modern Glass-Enclosed Study',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'study',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹16L - ₹24L',
      duration: '9 weeks',
      area: '200 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Study8,
      afterImage: Study8,
      additionalImages: [Study8],
      description: 'Sleek glass-enclosed home office',
      fullDescription: 'This modern glass-enclosed study creates a bright, airy workspace within the home. Floor-to-ceiling glass walls allow natural light to flow through while providing visual separation. The minimalist design features a floating desk, built-in storage, and clean lines. Motorized privacy glass can be activated when needed. The space includes a small meeting area with comfortable seating, making it perfect for both focused work and collaborative sessions.',
      challenges: 'Balancing openness with privacy',
      client: {
        name: 'Mr. & Mrs. Joshi',
        testimonial: 'The glass study is the highlight of our home. It feels open yet private when needed.'
      }
    },
    {
      id: 908,
      title: 'Vintage-Inspired Writer\'s Retreat',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'study',
      styles: ['vintage', 'literary'],
      budgetRange: '₹12L - ₹18L',
      duration: '7 weeks',
      area: '180 sq ft',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Study9,
      afterImage: Study9,
      additionalImages: [Study9],
      description: 'Charming writing nook with vintage appeal',
      fullDescription: 'This vintage-inspired writer\'s retreat features a roll-top desk, a comfortable wingback chair, and floor-to-ceiling bookshelves. The design draws inspiration from classic English libraries, with rich green walls, brass accents, and a Persian rug. A comfortable window seat provides a cozy spot for reading and contemplation. The space is designed to inspire creativity while offering all the functionality a writer needs.',
      challenges: 'Creating an inspiring yet functional writing space',
      client: {
        name: 'Ms. Meera Desai',
        testimonial: 'This study has become my creative sanctuary. The vintage aesthetic helps put me in the right mindset for writing.'
      }
    },
    {
      id: 909,
      title: 'Scandinavian Home Office',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'study',
      styles: ['scandinavian', 'minimalist'],
      budgetRange: '₹10L - ₹15L',
      duration: '6 weeks',
      area: '190 sq ft',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Study10,
      afterImage: Study10,
      additionalImages: [Study10],
      description: 'Light-filled Scandinavian workspace',
      fullDescription: 'This Scandinavian-inspired home office features a light, airy design with clean lines and natural materials. The white walls and light wood floors create a bright backdrop, while pops of color come from textiles and artwork. The built-in desk and shelving maximize space efficiency, and ergonomic furniture ensures comfort during long work sessions. Large windows provide plenty of natural light, and blackout shades are available for screen work.',
      challenges: 'Maintaining warmth in a predominantly white space',
      client: {
        name: 'Mr. Rohan Iyer',
        testimonial: 'The Scandinavian design makes my home office feel fresh and inspiring. It\'s the perfect environment for focused work.'
      }
    },
    {
      id: 910,
      title: 'Art Deco Study Lounge',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'study',
      styles: ['art-deco', 'luxury'],
      budgetRange: '₹18L - ₹25L',
      duration: '8 weeks',
      area: '250 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Study11,
      afterImage: Study11,
      additionalImages: [Study11],
      description: 'Glamorous Art Deco-inspired study',
      fullDescription: 'This Art Deco study features geometric patterns, rich materials, and luxurious finishes. The custom-designed desk has a lacquered finish with brass inlays, while the built-in bookshelves showcase collectibles and books. A velvet sofa provides comfortable seating, and a bar cart adds a touch of 1920s glamour. The color scheme of deep blues, emerald greens, and gold creates a sophisticated, moody atmosphere perfect for late-night work sessions.',
      challenges: 'Balancing bold design elements with functionality',
      client: {
        name: 'Mr. & Mrs. Khanna',
        testimonial: 'The Art Deco study is absolutely stunning. It makes working from home feel like a luxurious experience.'
      }
    },
    {
      id: 911,
      title: 'Compact Wall-Mounted Study',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'study',
      styles: ['modern', 'space-saving'],
      budgetRange: '₹5L - ₹8L',
      duration: '3 weeks',
      area: '80 sq ft',
      teamSize: '2 designers',
      rating: 4,
      beforeImage: Study12,
      afterImage: Study12,
      additionalImages: [Study12],
      description: 'Space-efficient wall-mounted workspace',
      fullDescription: 'This compact wall-mounted study is designed for small spaces without compromising on functionality. The fold-down desk transforms any corner into a workspace, while wall-mounted shelves provide storage. When not in use, the desk folds up to save space. The design includes built-in lighting and power outlets for convenience. Despite its small size, the workspace is fully equipped for productivity, making it ideal for apartments and small homes.',
      challenges: 'Maximizing functionality in a very small space',
      client: {
        name: 'Ms. Neha Gupta',
        testimonial: 'The wall-mounted study is perfect for my small apartment. It gives me a dedicated workspace without taking up much room.'
      }
    },
    // TV Unit Projects
    {
      id: 1000,
      title: 'Modern Floating TV Unit',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹1.5L - ₹2.5L',
      duration: '3 weeks',
      area: '12 ft wall',
      teamSize: '2 designers',
      rating: 5,
      beforeImage: Tv1,
      afterImage: Tv1,
      additionalImages: [Tv1],
      description: 'Sleek floating TV unit with ambient lighting',
      fullDescription: 'This modern floating TV unit features a clean, minimalist design with hidden storage compartments and integrated LED ambient lighting. The unit is wall-mounted to create a floating effect, making the room appear more spacious. The combination of matte finish and wood veneer adds warmth to the contemporary design. The cabinet includes concealed storage for media devices and wiring, maintaining a clutter-free look.',
      challenges: 'Ensuring secure wall-mounting and cable management',
      client: {
        name: 'Mr. Rohit Malhotra',
        testimonial: 'The floating TV unit is the centerpiece of our living room. The hidden storage keeps everything organized and the lighting adds a beautiful ambiance.'
      }
    },
    {
      id: 1001,
      title: 'Luxury Marble TV Unit',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['luxury', 'modern'],
      budgetRange: '₹3.5L - ₹5L',
      duration: '5 weeks',
      area: '14 ft wall',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Tv2,
      afterImage: Tv2,
      additionalImages: [Tv2],
      description: 'Elegant marble and wood TV unit',
      fullDescription: 'This luxurious TV unit combines premium Italian marble with rich walnut wood veneers to create a stunning focal point. The design features a floating marble top with backlit display shelves and concealed storage cabinets. The unit includes dedicated spaces for a soundbar, gaming consoles, and media equipment. The combination of natural stone and warm wood tones brings sophistication to any living space.',
      challenges: 'Matching marble patterns and ensuring structural integrity',
      client: {
        name: 'Mr. & Mrs. Khanna',
        testimonial: 'The marble TV unit exceeded our expectations. It adds a touch of luxury to our home and gets compliments from everyone who visits.'
      }
    },
    {
      id: 1002,
      title: 'Contemporary Media Wall',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['contemporary', 'modern'],
      budgetRange: '₹4L - ₹6L',
      duration: '6 weeks',
      area: '16 ft wall',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Tv3,
      afterImage: Tv3,
      additionalImages: [Tv3],
      description: 'Floor-to-ceiling media wall with integrated lighting',
      fullDescription: 'This custom-built media wall transforms an entire wall into a functional and stylish entertainment center. The design includes a recessed TV area, floating shelves, and concealed storage cabinets. The unit features integrated LED lighting that can be adjusted for different moods. The combination of matte laminate and wood finishes creates a warm yet contemporary look. The design also incorporates proper ventilation for electronic devices.',
      challenges: 'Creating a seamless look with multiple functional elements',
      client: {
        name: 'The Reddy Family',
        testimonial: 'The media wall has completely transformed our living room. It\'s both beautiful and incredibly functional with all the storage we need.'
      }
    },
    {
      id: 1003,
      title: 'Rustic Wooden TV Console',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['rustic', 'farmhouse'],
      budgetRange: '₹2L - ₹3.5L',
      duration: '4 weeks',
      area: '10 ft wall',
      teamSize: '2 designers',
      rating: 4,
      beforeImage: Tv4,
      afterImage: Tv4,
      additionalImages: [Tv4],
      description: 'Charming rustic TV console with barn door details',
      fullDescription: 'This rustic TV console brings warmth and character to any living space with its reclaimed wood construction and barn door details. The unit features a mix of open shelving and cabinet storage, perfect for displaying decor and hiding media equipment. The distressed finish and metal accents enhance the farmhouse aesthetic. The design includes space for a soundbar and gaming consoles, with proper cable management.',
      challenges: 'Achieving the perfect distressed finish',
      client: {
        name: 'Ms. Ananya Sharma',
        testimonial: 'The rustic TV console adds so much character to our home. The craftsmanship is exceptional, and it provides all the storage we need.'
      }
    },
    {
      id: 1004,
      title: 'Sleek Wall-Mounted Unit',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹2.5L - ₹4L',
      duration: '4 weeks',
      area: '12 ft wall',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Tv5,
      afterImage: Tv5,
      additionalImages: [Tv5],
      description: 'Ultra-slim wall-mounted entertainment unit',
      fullDescription: 'This ultra-slim wall-mounted TV unit creates a clean, uncluttered look with its minimalist design. The unit features a floating console with hidden storage and open shelving for media components. The high-gloss finish reflects light, making the space feel larger. Integrated LED lighting adds a modern touch and creates a floating effect. The design includes clever cable management solutions to maintain the clean aesthetic.',
      challenges: 'Ensuring secure mounting with minimal visible support',
      client: {
        name: 'Mr. Arjun Kapoor',
        testimonial: 'The wall-mounted unit gives our living room a sleek, modern look. The hidden storage is perfect for keeping everything organized.'
      }
    },
    {
      id: 1005,
      title: 'Entertainment Wall with Fireplace',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['modern', 'luxury'],
      budgetRange: '₹5L - ₹7L',
      duration: '7 weeks',
      area: '18 ft wall',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Tv6,
      afterImage: Tv6,
      additionalImages: [Tv6],
      description: 'Luxurious entertainment wall with electric fireplace',
      fullDescription: 'This stunning entertainment wall combines a large-screen TV with a modern electric fireplace, creating a cozy yet sophisticated focal point. The custom-built unit features a mix of open shelving, glass-front cabinets, and LED lighting. The natural stone surround adds texture and warmth, while the floating shelves provide display space for decor. The design includes proper ventilation for electronics and a hidden panel for cable management.',
      challenges: 'Integrating the fireplace with the TV unit seamlessly',
      client: {
        name: 'The Malhotra Family',
        testimonial: 'The entertainment wall with fireplace has transformed our living room into a luxurious retreat. It\'s the perfect place to relax and entertain.'
      }
    },
    {
      id: 1006,
      title: 'Corner TV Unit Solution',
      location: 'Kukatpally, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['modern', 'space-saving'],
      budgetRange: '₹1.8L - ₹2.8L',
      duration: '3 weeks',
      area: 'Corner unit',
      teamSize: '2 designers',
      rating: 4,
      beforeImage: Tv7,
      afterImage: Tv7,
      additionalImages: [Tv7],
      description: 'Space-saving corner TV unit',
      fullDescription: 'This cleverly designed corner TV unit maximizes space in smaller living areas. The L-shaped design fits perfectly into any corner, featuring floating shelves, closed cabinets, and open display areas. The light wood finish keeps the space feeling open and airy, while the dark accents add contrast. The unit includes space for a soundbar, gaming consoles, and media storage, all while maintaining a clean, uncluttered look.',
      challenges: 'Optimizing storage in a corner configuration',
      client: {
        name: 'Ms. Priya Nair',
        testimonial: 'The corner TV unit was the perfect solution for our small living room. It provides all the storage we need without taking up too much space.'
      }
    },
    {
      id: 1007,
      title: 'Mid-Century Modern TV Stand',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['mid-century', 'retro'],
      budgetRange: '₹2.2L - ₹3.5L',
      duration: '4 weeks',
      area: '10 ft wall',
      teamSize: '2 designers',
      rating: 5,
      beforeImage: Tv8,
      afterImage: Tv8,
      additionalImages: [Tv8],
      description: 'Retro-inspired TV stand with hairpin legs',
      fullDescription: 'This mid-century modern TV stand features clean lines, tapered legs, and warm wood tones that pay homage to 1950s design. The unit includes a combination of open shelving and sliding door cabinets for flexible storage. The rich walnut finish and brass hardware add a touch of sophistication. The design accommodates all media components while maintaining a light, airy feel. The hairpin legs elevate the unit, creating a floating effect.',
      challenges: 'Achieving authentic mid-century details',
      client: {
        name: 'Mr. Rahul Mehta',
        testimonial: 'The mid-century TV stand is exactly what we were looking for. It adds character to our living room and provides plenty of storage.'
      }
    },
    {
      id: 1008,
      title: 'Entertainment Wall with Bookshelves',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['transitional', 'modern'],
      budgetRange: '₹4.5L - ₹6.5L',
      duration: '6 weeks',
      area: '20 ft wall',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Tv9,
      afterImage: Tv9,
      additionalImages: [Tv9],
      description: 'Custom entertainment wall with built-in bookshelves',
      fullDescription: 'This custom-built entertainment wall combines a media center with floor-to-ceiling bookshelves, creating a stunning focal point. The design features a recessed TV area, glass-front cabinets, and open shelving for books and decor. The mix of wood tones and white finishes keeps the space feeling bright and airy. The unit includes integrated lighting to highlight displays and create ambiance. The design also incorporates hidden storage for media equipment and wiring.',
      challenges: 'Balancing display space with storage needs',
      client: {
        name: 'The Iyer Family',
        testimonial: 'The entertainment wall is both beautiful and functional. We love having our book collection on display alongside the TV.'
      }
    },
    {
      id: 1009,
      title: 'Sleek Black TV Console',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['modern', 'contemporary'],
      budgetRange: '₹2.8L - ₹4.2L',
      duration: '4 weeks',
      area: '12 ft wall',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Tv10,
      afterImage: Tv10,
      additionalImages: [Tv10],
      description: 'Modern black TV console with glass accents',
      fullDescription: 'This sleek black TV console makes a bold statement with its high-gloss finish and glass accents. The design features a floating base with LED lighting that creates a dramatic floating effect. The combination of black lacquer and tempered glass gives the unit a contemporary, high-end look. The console includes ample storage with sliding doors and open compartments for media components. The design also incorporates cable management to maintain a clean, uncluttered appearance.',
      challenges: 'Preventing fingerprints on high-gloss surfaces',
      client: {
        name: 'Mr. Vikram Joshi',
        testimonial: 'The black TV console adds a touch of sophistication to our living room. The lighting effects are stunning, especially in the evening.'
      }
    },
    {
      id: 1010,
      title: 'Minimalist White TV Unit',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['minimalist', 'scandinavian'],
      budgetRange: '₹2L - ₹3.2L',
      duration: '3 weeks',
      area: '10 ft wall',
      teamSize: '2 designers',
      rating: 4,
      beforeImage: Tv11,
      afterImage: Tv11,
      additionalImages: [Tv11],
      description: 'Clean-lined white TV unit with oak accents',
      fullDescription: 'This minimalist white TV unit creates a bright, airy feel with its clean lines and light wood accents. The design features a floating console with two-tone cabinetry and open shelving. The white high-gloss finish reflects light, making the space feel larger, while the warm oak accents add natural warmth. The unit includes hidden storage for media components and proper cable management. The simple, uncluttered design complements any modern or Scandinavian-inspired interior.',
      challenges: 'Maintaining clean lines while providing adequate storage',
      client: {
        name: 'Ms. Neha Reddy',
        testimonial: 'The white TV unit is exactly what we wanted - simple, functional, and beautiful. It makes our living room feel so much more spacious.'
      }
    },
    {
      id: 1011,
      title: 'Entertainment Wall with Display Niche',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'tv-unit',
      styles: ['modern', 'luxury'],
      budgetRange: '₹4.8L - ₹6.8L',
      duration: '7 weeks',
      area: '22 ft wall',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Tv12,
      afterImage: Tv12,
      additionalImages: [Tv12],
      description: 'Luxury entertainment wall with art display niche',
      fullDescription: 'This expansive entertainment wall combines a large-screen TV with a dedicated art display niche, creating a sophisticated media and art gallery. The design features a mix of open shelving, glass-front cabinets, and integrated lighting. The dark wood finish contrasts beautifully with the white walls, while the backlit art niche becomes a focal point. The unit includes custom storage for all media equipment, with proper ventilation and cable management. The design also incorporates a built-in sound system for a complete home theater experience.',
      challenges: 'Integrating the art display with the entertainment center',
      client: {
        name: 'Mr. & Mrs. Kapoor',
        testimonial: 'The entertainment wall is absolutely stunning. It combines our love for art and entertainment in one beautiful design. The craftsmanship is exceptional.'
      }
    },
    // Wardrobe Projects
    {
      id: 1100,
      title: 'Walk-In Wardrobe with Island Dressing',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['luxury', 'modern'],
      budgetRange: '₹8L - ₹12L',
      duration: '8 weeks',
      area: '250 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Wardrobe1,
      afterImage: Wardrobe1,
      additionalImages: [Wardrobe1],
      description: 'Luxurious walk-in wardrobe with central island',
      fullDescription: 'This spacious walk-in wardrobe features a central island with glass-top display cases, perfect for showcasing accessories and jewelry. The design includes floor-to-ceiling cabinets with glass-front doors, LED lighting, and a full-length mirror wall. The neutral color palette with gold accents creates a luxurious atmosphere, while the custom cabinetry provides ample storage for clothing, shoes, and accessories. The island includes soft-close drawers and a built-in safe for valuables.',
      challenges: 'Designing the island to be both functional and a focal point',
      client: {
        name: 'Ms. Aisha Khan',
        testimonial: 'My walk-in wardrobe is like something out of a luxury boutique. The island is perfect for organizing my jewelry, and the lighting makes everything look beautiful.'
      }
    },
    {
      id: 1101,
      title: 'Sliding Door Wardrobe with Mirror Finish',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹3.5L - ₹5.5L',
      duration: '5 weeks',
      area: '12 ft wall',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Wardrobe2,
      afterImage: Wardrobe2,
      additionalImages: [Wardrobe2],
      description: 'Sleek mirrored wardrobe with sliding doors',
      fullDescription: 'This modern wardrobe features full-height sliding mirror doors that create the illusion of more space while providing full-length mirror functionality. The interior is customized with a mix of hanging space, shelves, and drawers, all with soft-close mechanisms. The high-gloss white finish reflects light beautifully, making the room feel larger and brighter. The design includes dedicated sections for different types of clothing and accessories, with special compartments for ties, belts, and watches.',
      challenges: 'Ensuring smooth operation of the sliding doors',
      client: {
        name: 'Mr. Rahul Verma',
        testimonial: 'The mirrored wardrobe has completely transformed our bedroom. It makes the room feel twice as big and provides so much storage.'
      }
    },
    {
      id: 1102,
      title: 'Classic Wooden Wardrobe with Carvings',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['classic', 'traditional'],
      budgetRange: '₹6L - ₹9L',
      duration: '7 weeks',
      area: '14 ft wall',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Wardrobe3,
      afterImage: Wardrobe3,
      additionalImages: [Wardrobe3],
      description: 'Hand-carved wooden wardrobe with antique finish',
      fullDescription: 'This exquisite hand-carved wooden wardrobe features traditional motifs and an antique finish that adds old-world charm to any bedroom. The solid wood construction ensures durability, while the intricate carvings showcase fine craftsmanship. The interior is fitted with adjustable shelves, hanging rods, and specialized drawers for different types of clothing. The brass hardware complements the warm wood tones, and the mirrored center panel adds functionality. The wardrobe includes a dedicated space for shoes and accessories, with pull-out trays and velvet-lined drawers.',
      challenges: 'Matching the antique finish with existing furniture',
      client: {
        name: 'The Reddy Family',
        testimonial: 'The craftsmanship on our wardrobe is absolutely stunning. It\'s like having a piece of art in our bedroom that also provides amazing storage.'
      }
    },
    {
      id: 1103,
      title: 'Corner Wardrobe with Glass Accents',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['modern', 'contemporary'],
      budgetRange: '₹4.5L - ₹6.5L',
      duration: '6 weeks',
      area: 'Corner unit',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Wardrobe4,
      afterImage: Wardrobe4,
      additionalImages: [Wardrobe4],
      description: 'Space-saving corner wardrobe with glass doors',
      fullDescription: 'This innovative corner wardrobe maximizes space in smaller bedrooms with its clever L-shaped design. The combination of matte finish and glass-front doors creates visual interest while allowing for display. The interior features pull-out racks, adjustable shelves, and specialized storage for accessories. The mirrored panels help to reflect light and create a sense of space. The design includes a pull-out tie and belt rack, jewelry drawer with velvet lining, and dedicated shoe storage with proper ventilation.',
      challenges: 'Optimizing the corner space for maximum storage',
      client: {
        name: 'Ms. Priya Nair',
        testimonial: 'The corner wardrobe was the perfect solution for our small bedroom. It provides so much more storage than I thought possible in that space.'
      }
    },
    {
      id: 1104,
      title: 'Walk-In Closet with Vanity',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['luxury', 'glam'],
      budgetRange: '₹10L - ₹15L',
      duration: '9 weeks',
      area: '300 sq ft',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Wardrobe5,
      afterImage: Wardrobe5,
      additionalImages: [Wardrobe5],
      description: 'Luxurious walk-in closet with built-in vanity',
      fullDescription: 'This expansive walk-in closet features a central island with glass display cases, a built-in vanity with Hollywood-style lighting, and custom cabinetry throughout. The design includes a dedicated shoe wall with glass-front cabinets, handbag displays with individual lighting, and a rotating tie and belt rack. The vanity area includes a large mirror with dimmable lighting and ample storage for cosmetics. The space is finished with plush carpeting, a full-length mirror, and a comfortable seating area. The custom lighting system can be adjusted to create different moods and highlight specific areas.',
      challenges: 'Integrating the vanity area with the storage spaces',
      client: {
        name: 'Mrs. Ananya Kapoor',
        testimonial: 'My walk-in closet is my sanctuary. The vanity area is perfect for getting ready, and I love how everything has its place. The lighting makes me feel like a movie star!'
      }
    },
    {
      id: 1105,
      title: 'Sliding Door Wardrobe with Wooden Finish',
      location: 'Madhapur, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['modern', 'scandinavian'],
      budgetRange: '₹3.8L - ₹5.8L',
      duration: '5 weeks',
      area: '10 ft wall',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Wardrobe6,
      afterImage: Wardrobe6,
      additionalImages: [Wardrobe6],
      description: 'Minimalist wardrobe with natural wood finish',
      fullDescription: 'This Scandinavian-inspired wardrobe features clean lines, a light wood finish, and full-height sliding doors that save space in the bedroom. The design emphasizes functionality with adjustable shelves, hanging space for different clothing lengths, and deep drawers for folded items. The natural wood grain adds warmth to the space, while the minimalist hardware maintains the clean aesthetic. The interior includes specialized storage for accessories, with pull-out trays for jewelry and built-in dividers for scarves and belts. The soft-close mechanisms ensure quiet operation and the smooth-gliding doors make accessing your clothes effortless.',
      challenges: 'Achieving the perfect wood finish to match existing furniture',
      client: {
        name: 'Mr. Arjun Mehta',
        testimonial: 'The wardrobe has a beautiful, natural look that fits perfectly with our minimalist decor. The sliding doors are so smooth, and we love all the thoughtful storage solutions inside.'
      }
    },
    {
      id: 1106,
      title: 'Walk-In Wardrobe with Seating Area',
      location: 'Gachibowli, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['luxury', 'contemporary'],
      budgetRange: '₹12L - ₹18L',
      duration: '10 weeks',
      area: '350 sq ft',
      teamSize: '5 designers',
      rating: 5,
      beforeImage: Wardrobe7,
      afterImage: Wardrobe7,
      additionalImages: [Wardrobe7],
      description: 'Spacious walk-in wardrobe with lounge area',
      fullDescription: 'This luxurious walk-in wardrobe is more than just a dressing room—it\'s a personal retreat. The space includes a comfortable seating area, a central island with glass display cases, and custom cabinetry throughout. The design features a dedicated section for formal wear, complete with a valet rod and full-length mirror. The shoe display wall with LED lighting showcases the collection, while the handbag cabinets feature individual glass shelves. The lounge area includes a chaise lounge and a coffee table, creating a space to relax and plan outfits. The lighting system is fully customizable, with options for different moods and times of day.',
      challenges: 'Creating distinct zones within the large space',
      client: {
        name: 'Mr. & Mrs. Malhotra',
        testimonial: 'Our walk-in wardrobe is our favorite room in the house. It\'s so much more than storage—it\'s a beautiful, functional space where we start and end our days.'
      }
    },
    {
      id: 1107,
      title: 'Reach-In Wardrobe with Glass Accents',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['modern', 'luxury'],
      budgetRange: '₹5L - ₹7.5L',
      duration: '6 weeks',
      area: '15 ft wall',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Wardrobe8,
      afterImage: Wardrobe8,
      additionalImages: [Wardrobe8],
      description: 'Elegant reach-in wardrobe with glass details',
      fullDescription: 'This sophisticated reach-in wardrobe combines functionality with high-end design. The mix of glass-front and solid doors creates visual interest while providing both display and concealed storage. The interior is fully customized with pull-out trouser racks, tie and belt organizers, and velvet-lined drawers for delicate items. The LED lighting illuminates the contents beautifully, and the full-height mirror on one door adds functionality. The high-gloss finish reflects light, making the space feel larger, while the metal accents add a touch of luxury.',
      challenges: 'Balancing the glass and solid elements',
      client: {
        name: 'Ms. Neha Reddy',
        testimonial: 'The wardrobe is both beautiful and practical. The glass doors make it easy to see my clothes, and the lighting makes everything look amazing.'
      }
    },
    {
      id: 1108,
      title: 'Kids\' Wardrobe with Fun Design',
      location: 'Kukatpally, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['kids', 'colorful'],
      budgetRange: '₹2.5L - ₹4L',
      duration: '4 weeks',
      area: '8 ft wall',
      teamSize: '2 designers',
      rating: 5,
      beforeImage: Wardrobe9,
      afterImage: Wardrobe9,
      additionalImages: [Wardrobe9],
      description: 'Playful wardrobe for children\'s room',
      fullDescription: 'This charming wardrobe is designed specifically for children, with colorful accents and fun details. The design includes a lower section with easy-to-reach hanging rods and shelves, allowing kids to access their clothes independently. The upper section provides additional storage for seasonal items. The cabinet doors feature a wipe-clean finish and colorful handles at child height. The interior includes adjustable shelves that can be reconfigured as the child grows. The design incorporates safety features like rounded corners and soft-close hinges. The playful design elements, such as the cloud-shaped cutouts and colorful knobs, make getting dressed fun.',
      challenges: 'Creating storage accessible to children',
      client: {
        name: 'The Patel Family',
        testimonial: 'Our kids love their new wardrobe! They can reach all their clothes by themselves, which has made our morning routine so much easier.'
      }
    },
    {
      id: 1109,
      title: 'Sliding Door Wardrobe with Mirror Panels',
      location: 'Banjara Hills, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['modern', 'minimalist'],
      budgetRange: '₹4.2L - ₹6.2L',
      duration: '5 weeks',
      area: '12 ft wall',
      teamSize: '3 designers',
      rating: 5,
      beforeImage: Wardrobe10,
      afterImage: Wardrobe10,
      additionalImages: [Wardrobe10],
      description: 'Sleek mirrored wardrobe with hidden storage',
      fullDescription: 'This modern wardrobe features floor-to-ceiling sliding doors with mirrored panels that create the illusion of space while providing full-length mirror functionality. The design includes a combination of hanging space, shelves, and drawers, all with soft-close mechanisms. The mirrored surfaces reflect light throughout the room, making it feel larger and brighter. The interior is fully customizable with adjustable shelving and pull-out accessories. The high-gloss finish adds a touch of luxury, while the minimalist design ensures it works with any decor style. The wardrobe includes specialized storage for shoes, handbags, and accessories.',
      challenges: 'Ensuring the mirrors are properly secured',
      client: {
        name: 'Mr. Rohit Khanna',
        testimonial: 'The mirrored wardrobe has completely transformed our bedroom. It makes the room feel twice as big and provides so much storage.'
      }
    },
    {
      id: 1110,
      title: 'Walk-In Wardrobe with Dressing Table',
      location: 'Jubilee Hills, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['luxury', 'glam'],
      budgetRange: '₹9L - ₹13L',
      duration: '8 weeks',
      area: '280 sq ft',
      teamSize: '4 designers',
      rating: 5,
      beforeImage: Wardrobe11,
      afterImage: Wardrobe11,
      additionalImages: [Wardrobe11],
      description: 'Luxurious walk-in with built-in vanity',
      fullDescription: 'This elegant walk-in wardrobe features a dedicated dressing area with a large mirror and built-in vanity. The design includes floor-to-ceiling cabinetry with a mix of glass-front and solid doors. The central island provides additional storage and display space, while the built-in seating offers a comfortable spot to put on shoes. The vanity area includes a large mirror with Hollywood-style lighting and ample storage for cosmetics. The space is finished with plush carpeting and decorative molding. The custom lighting system can be adjusted to create different moods, from bright task lighting to soft ambient light.',
      challenges: 'Creating a cohesive look with multiple functional areas',
      client: {
        name: 'Mrs. Priyanka Sharma',
        testimonial: 'My walk-in wardrobe is my happy place. The vanity area is perfect for getting ready, and I love how everything is so organized and beautiful.'
      }
    },
    {
      id: 1111,
      title: 'Built-In Wardrobe with Open Shelving',
      location: 'Hitech City, Hyderabad, India',
      roomType: 'wardrobe',
      styles: ['modern', 'scandinavian'],
      budgetRange: '₹3.5L - ₹5.2L',
      duration: '5 weeks',
      area: '14 ft wall',
      teamSize: '3 designers',
      rating: 4,
      beforeImage: Wardrobe12,
      afterImage: Wardrobe12,
      additionalImages: [Wardrobe12],
      description: 'Minimalist wardrobe with open and closed storage',
      fullDescription: 'This modern built-in wardrobe combines open shelving with closed storage for a flexible and functional design. The open sections provide easy access to frequently used items, while the closed cabinets keep less attractive items out of sight. The design features clean lines, a light wood finish, and minimalist hardware. The interior includes adjustable shelves, hanging space, and specialized storage for accessories. The open shelving is perfect for displaying decorative items and folded clothing, while the closed sections provide ample space for hanging clothes and storing bulkier items. The design maximizes storage while maintaining a light, airy feel.',
      challenges: 'Balancing open and closed storage',
      client: {
        name: 'Mr. Vikram Iyer',
        testimonial: 'The wardrobe is both beautiful and practical. The combination of open and closed storage gives us the flexibility we needed, and the design fits perfectly with our modern decor.'
      }
    }
  ];

  // Filter projects
  const filteredProjects = useMemo(() => {
    return allProjects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         project.location.toLowerCase().includes(filters.search.toLowerCase()) ||
                         project.description.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesRoomType = filters.roomType === 'all' || project.roomType === filters.roomType;
      const matchesStyle = filters.style === 'all' || project.styles.includes(filters.style);

      return matchesSearch && matchesRoomType && matchesStyle;
    });

    return filtered;
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      roomType: 'all',
      style: 'all'
    });
  };

  const handleGetQuote = (project) => {
    setSelectedProject(project);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted">Loading transformations...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Project Transformations Gallery - HitsPerfect Interiors</title>
        <meta name="description" content="Explore our stunning portfolio of home transformations, kitchen renovations, luxury office spaces, and bedroom designs. See how HitsPerfect creates experiential environments." />
        <meta name="keywords" content="interior design portfolio, home transformations, kitchen renovations, luxury interiors, before after" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="pt-32 pb-16 px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-6">
                Project Transformations
                <span className="block text-accent">Gallery</span>
              </h1>
              <p className="text-xl text-muted max-w-3xl mx-auto mb-8 leading-relaxed">
                Discover how we transform ordinary spaces into extraordinary experiences. 
                Each project tells a unique story of vision, craftsmanship, and lifestyle enhancement.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-accent hover:bg-cta text-accent-foreground"
                  onClick={() => window.location.href = '/consultation-booking-system'}
                >
                  Start Your Transformation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Palette"
                  iconPosition="left"
                  className="border-accent text-accent hover:bg-accent/10"
                  onClick={() => window.location.href = '/style-discovery-experience'}
                >
                  Discover Your Style
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          {/* Filter Bar */}
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            projectCount={filteredProjects.length}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className={`grid gap-8 ${
                viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :'grid-cols-1 max-w-4xl mx-auto'
              }`}
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onViewDetails={handleGetQuote}
                  index={index}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <Icon name="Search" size={64} className="text-muted mx-auto mb-4" />
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                No Projects Found
              </h3>
              <p className="text-muted mb-6">
                Try adjusting your filters to discover more transformations.
              </p>
              <Button
                variant="outline"
                iconName="RotateCcw"
                iconPosition="left"
                onClick={handleClearFilters}
              >
                Clear All Filters
              </Button>
            </motion.div>
          )}

        </div>

        {/* Quote Modal */}
        <QuoteModal
          project={selectedProject}
          isOpen={isQuoteModalOpen}
          onClose={handleCloseQuoteModal}
        />

        {/* Call to Action Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-accent/5 to-cta/5 py-16 px-6 lg:px-8"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-muted mb-8 leading-relaxed">
              Join hundreds of satisfied clients who have experienced the HitsPerfect difference. 
              Let's create your dream space together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-accent hover:bg-cta text-accent-foreground"
                onClick={() => window.location.href = '/consultation-booking-system'}
              >
                Book Free Consultation
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="border-accent text-accent hover:bg-accent/10"
              >
                Call (555) 123-4567
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
};

export default ProjectTransformationsGallery;