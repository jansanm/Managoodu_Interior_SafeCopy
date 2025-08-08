import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import QuizIntro from './components/QuizIntro';
import QuizProgress from './components/QuizProgress';
import QuestionCard from './components/QuestionCard';
import StyleResults from './components/StyleResults';

const StyleDiscoveryExperience = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0); // 0 = intro, 1-8 = questions, 9 = results
  const [answers, setAnswers] = useState({});
  const [styleProfile, setStyleProfile] = useState(null);

  const questions = [
    {
      id: 1,
      type: 'color-palette',
      title: "Which color palette speaks to you?",
      description: "Choose the combination that makes you feel most at home and inspired.",
      options: [
        {
          id: 'warm-neutrals',
          name: 'Warm Neutrals',
          description: 'Creamy whites, soft beiges, warm grays',
          colors: ['#F5F5DC', '#D2B48C', '#8B7D6B', '#A0522D']
        },
        {
          id: 'cool-minimalist',
          name: 'Cool Minimalist',
          description: 'Pure whites, cool grays, soft blues',
          colors: ['#FFFFFF', '#F8F8FF', '#B0C4DE', '#708090']
        },
        {
          id: 'earthy-rich',
          name: 'Earthy Rich',
          description: 'Deep greens, terracotta, warm browns',
          colors: ['#8FBC8F', '#CD853F', '#A0522D', '#2F4F4F']
        },
        {
          id: 'bold-dramatic',
          name: 'Bold Dramatic',
          description: 'Deep navy, charcoal, gold accents',
          colors: ['#191970', '#2F2F2F', '#FFD700', '#8B4513']
        }
      ]
    },
    {
      id: 2,
      type: 'visual-preference',
      title: "Which living space feels most like \'you\'?",
      description: "Trust your instincts and choose the room that makes you want to curl up with a book.",
      options: [
        {
          id: 'modern-minimalist',
          name: 'Modern Minimalist',
          description: 'Clean lines, open spaces, functional beauty',
          image: '/assets/images/Interior_7.jpg'
        },
        {
          id: 'cozy-traditional',
          name: 'Cozy Traditional',
          description: 'Warm textures, classic furniture, layered comfort',
          image: '/assets/images/Interior_9.jpg'
        },
        {
          id: 'eclectic-bohemian',
          name: 'Eclectic Bohemian',
          description: 'Mixed patterns, global influences, artistic flair',
          image: '/assets/images/Interior_12.jpg'
        },
        {
          id: 'industrial-chic',
          name: 'Industrial Chic',
          description: 'Raw materials, exposed elements, urban edge',
          image: '/assets/Interior_13.jpg'
        }
      ]
    },
    {
      id: 3,
      type: 'lifestyle',
      title: "How do you love to spend your evenings at home?",
      description: "Your lifestyle shapes your space. Help us understand how you live and entertain.",
      options: [
        {
          id: 'quiet-relaxation',
          name: 'Quiet Relaxation',
          description: 'Reading, meditation, peaceful solitude',
          icon: 'Book'
        },
        {
          id: 'social-entertaining',
          name: 'Social Entertaining',
          description: 'Hosting friends, dinner parties, gatherings',
          icon: 'Users'
        },
        {
          id: 'creative-pursuits',
          name: 'Creative Pursuits',
          description: 'Art, music, crafting, personal projects',
          icon: 'Palette'
        },
        {
          id: 'family-time',
          name: 'Family Time',
          description: 'Quality time with loved ones, games, movies',
          icon: 'Heart'
        }
      ]
    },
    {
      id: 4,
      type: 'multiple-choice',
      title: "What\'s your approach to home organization?",
      description: "Understanding your organizational style helps us design spaces that work with your natural habits.",
      options: [
        {
          id: 'everything-hidden',
          name: 'Everything in its place, hidden away',
          description: 'Clean surfaces, concealed storage, minimalist appearance'
        },
        {
          id: 'beautiful-display',
          name: 'Beautiful things deserve to be displayed',
          description: 'Open shelving, curated collections, functional art'
        },
        {
          id: 'organized-chaos',
          name: 'Organized chaos works for me',
          description: 'Lived-in feel, accessible storage, flexible systems'
        },
        {
          id: 'seasonal-rotation',
          name: 'I like to change things seasonally',
          description: 'Adaptable spaces, rotating decor, fresh updates'
        }
      ]
    },
    {
      id: 5,
      type: 'visual-preference',
      title: "Which kitchen style makes you want to cook?",
      description: "The heart of the home should inspire your culinary creativity.",
      options: [
        {
          id: 'sleek-modern',
          name: 'Sleek Modern',
          description: 'High-gloss finishes, integrated appliances, clean geometry',
          image: '/src/pages/style-discovery-experience/components/Kitchen_4.jpg'
        },
        {
          id: 'farmhouse-charm',
          name: 'Farmhouse Charm',
          description: 'Shaker cabinets, natural wood, vintage touches',
          image: '/src/pages/style-discovery-experience/components/Kitchen_5.jpg'
        },
        {
          id: 'professional-grade',
          name: 'Professional Grade',
          description: 'Commercial appliances, marble counters, chef-inspired',
          image: '/src/pages/style-discovery-experience/components/Kitchen_8.jpg'
        },
        {
          id: 'cozy-cottage',
          name: 'Cozy Cottage',
          description: 'Painted cabinets, open shelving, homey atmosphere',
          image: '/src/pages/style-discovery-experience/components/Kitchen_9.jpg'
        }
      ]
    },
    {
      id: 6,
      type: 'lifestyle',
      title: "What\'s most important in your bedroom sanctuary?",
      description: "Your bedroom should be your personal retreat. What matters most to you?",
      options: [
        {
          id: 'ultimate-comfort',
          name: 'Ultimate Comfort',
          description: 'Luxurious bedding, perfect temperature, cloud-like feel',
          icon: 'Moon'
        },
        {
          id: 'organized-efficiency',
          name: 'Organized Efficiency',
          description: 'Smart storage, morning routine optimization, everything accessible',
          icon: 'Clock'
        },
        {
          id: 'romantic-ambiance',
          name: 'Romantic Ambiance',
          description: 'Soft lighting, beautiful textures, intimate atmosphere',
          icon: 'Heart'
        },
        {
          id: 'work-life-balance',
          name: 'Work-Life Balance',
          description: 'Dedicated workspace, technology integration, productivity zone',
          icon: 'Laptop'
        }
      ]
    },
    {
      id: 7,
      type: 'multiple-choice',
      title: "How do you feel about bold statement pieces?",
      description: "Understanding your comfort level with dramatic elements helps us balance your design.",
      options: [
        {
          id: 'love-statements',
          name: 'I love one dramatic focal point per room',
          description: 'Statement art, bold furniture, conversation starters'
        },
        {
          id: 'subtle-interest',
          name: 'I prefer subtle visual interest',
          description: 'Textural variety, tonal contrasts, understated elegance'
        },
        {
          id: 'multiple-statements',
          name: 'More is more - I love layered drama',
          description: 'Bold patterns, rich colors, maximalist approach'
        },
        {
          id: 'timeless-classic',
          name: 'I stick with timeless, classic pieces',
          description: 'Investment furniture, neutral palette, enduring style'
        }
      ]
    },
    {
      id: 8,
      type: 'lifestyle',
      title: "What\'s your dream way to start the morning?",
      description: "Your morning routine influences how we design your most-used spaces.",
      options: [
        {
          id: 'peaceful-ritual',
          name: 'Peaceful Morning Ritual',
          description: 'Meditation, journaling, gentle start to the day',
          icon: 'Sunrise'
        },
        {
          id: 'energetic-workout',
          name: 'Energetic Home Workout',
          description: 'Exercise space, motivating environment, active lifestyle',
          icon: 'Zap'
        },
        {
          id: 'gourmet-breakfast',
          name: 'Gourmet Breakfast Creation',
          description: 'Cooking, fresh ingredients, culinary exploration',
          icon: 'Coffee'
        },
        {
          id: 'efficient-routine',
          name: 'Efficient Get-Ready Routine',
          description: 'Streamlined process, organized systems, quick preparation',
          icon: 'Clock'
        }
      ]
    }
  ];

  const generateStyleProfile = (userAnswers) => {
    // Mock style analysis based on answers
    const styleMapping = {
      'warm-neutrals': 'Transitional',
      'cool-minimalist': 'Modern Minimalist',
      'earthy-rich': 'Organic Modern',
      'bold-dramatic': 'Contemporary Luxury',
      'modern-minimalist': 'Scandinavian',
      'cozy-traditional': 'Traditional',
      'eclectic-bohemian': 'Bohemian',
      'industrial-chic': 'Industrial'
    };

    const primaryStyleKey = userAnswers[1] || userAnswers[2] || 'modern-minimalist';
    const primaryStyle = {
      name: styleMapping[primaryStyleKey] || 'Modern Transitional',
      description: `Your style perfectly balances sophistication with comfort, creating spaces that are both beautiful and livable. You appreciate quality craftsmanship and timeless design elements that evolve with your lifestyle.`,
      characteristics: `Clean lines with warm touches, quality materials, functional beauty, and spaces that feel both elegant and approachable.`,
      inspirationImage: '/src/pages/style-discovery-experience/components/Kitchen_5.jpg'
    };

    const secondaryStyle = {
      name: 'Organic Elements',
      characteristics: `Natural textures, sustainable materials, and biophilic design elements that connect you with nature.`
    };

    const colorPalette = [
      { name: 'Warm White', hex: '#FAFAFA' },
      { name: 'Charcoal', hex: '#1A1A1A' },
      { name: 'Luxury Gold', hex: '#D4AF37' },
      { name: 'Sage Green', hex: '#87A96B' },
      { name: 'Warm Gray', hex: '#6B6B6B' }
    ];

    const designerMatch = {
      name: 'Sarah Chen',
      title: 'Senior Interior Designer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
      bio: `Sarah specializes in creating sophisticated yet comfortable spaces that reflect her clients' personalities. With 12 years of experience, she's known for her ability to blend modern functionality with timeless elegance.`,
      specialties: ['Modern Transitional', 'Luxury Residential', 'Space Planning', 'Color Consultation'],
      matchPercentage: 94
    };

    const recommendations = [
      {
        id: 1,
        title: 'Westside Modern Transformation',
        location: 'Beverly Hills, CA',
        style: 'Modern Transitional',
        image: '/assets/Interior_14.jpg',
        matchScore: 96
      },
      {
        id: 2,
        title: 'Downtown Loft Renovation',
        location: 'Manhattan, NY',
        style: 'Contemporary',
        image: '/assets/Interior_16.jpg',
        matchScore: 89
      },
      {
        id: 3,
        title: 'Suburban Family Haven',
        location: 'Palo Alto, CA',
        style: 'Transitional',
        image: '/assets/Interior_15.jpg',
        matchScore: 92
      }
    ];

    return {
      primaryStyle,
      secondaryStyle,
      colorPalette,
      designerMatch,
      recommendations
    };
  };

  const handleStartQuiz = () => {
    setCurrentStep(1);
  };

  const handleAnswer = (questionId, answerId) => {
    const newAnswers = { ...answers, [questionId]: answerId };
    setAnswers(newAnswers);

    // Auto-advance to next question after a brief delay
    setTimeout(() => {
      if (currentStep < questions.length) {
        setCurrentStep(currentStep + 1);
      } else {
        // Generate results
        const profile = generateStyleProfile(newAnswers);
        setStyleProfile(profile);
        setCurrentStep(questions.length + 1);
      }
    }, 500);
  };

  const handleStartOver = () => {
    setCurrentStep(0);
    setAnswers({});
    setStyleProfile(null);
  };

  const handleBookConsultation = () => {
    navigate('/consultation-booking-system', { 
      state: { 
        styleProfile,
        source: 'style-quiz'
      }
    });
  };

  const handleExploreProjects = () => {
    navigate('/project-transformations-gallery', {
      state: {
        filterByStyle: styleProfile?.primaryStyle?.name
      }
    });
  };

  const currentQuestion = questions[currentStep - 1];
  const totalSteps = questions.length;
  const progress = currentStep === 0 ? 0 : ((currentStep - 1) / totalSteps) * 100;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <div className="container mx-auto px-6 py-12">
          {currentStep === 0 && (
            <QuizIntro onStartQuiz={handleStartQuiz} />
          )}

          {currentStep > 0 && currentStep <= totalSteps && (
            <div className="max-w-6xl mx-auto">
              <QuizProgress 
                currentStep={currentStep}
                totalSteps={totalSteps}
                progress={progress}
              />
              
              <QuestionCard
                question={currentQuestion}
                onAnswer={(answerId) => handleAnswer(currentQuestion.id, answerId)}
                selectedAnswer={answers[currentQuestion.id]}
              />
            </div>
          )}

          {currentStep > totalSteps && styleProfile && (
            <StyleResults
              styleProfile={styleProfile}
              onStartOver={handleStartOver}
              onBookConsultation={handleBookConsultation}
              onExploreProjects={handleExploreProjects}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-border py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} HitsPerfect Interiors. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default StyleDiscoveryExperience;