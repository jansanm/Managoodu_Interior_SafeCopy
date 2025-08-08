import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InstagramFeed = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const instagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
      caption: "Minimalist living room transformation complete! ✨ Clean lines, warm textures, and perfect lighting create this serene sanctuary. #MinimalistDesign #InteriorDesign",
      likes: 2847,
      comments: 156,
      timestamp: "2 hours ago",
      location: "Manhattan, NY",
      tags: ["#minimalist", "#livingroom", "#transformation"]
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
      caption: "Kitchen goals achieved! 🍳 This modern culinary space combines functionality with stunning aesthetics. Every detail carefully curated. #KitchenDesign #ModernHome",
      likes: 3521,
      comments: 203,
      timestamp: "5 hours ago",
      location: "Brooklyn Heights, NY",
      tags: ["#kitchen", "#modern", "#luxury"]
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&h=400&fit=crop",
      caption: "Bedroom bliss in progress 🛏️ Creating a personal retreat with custom built-ins and luxurious finishes. Sweet dreams are made of this! #BedroomDesign #CustomBuiltIns",
      likes: 1923,
      comments: 89,
      timestamp: "8 hours ago",
      location: "Upper East Side, NY",
      tags: ["#bedroom", "#luxury", "#custom"]
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=400&fit=crop",
      caption: "Home office perfection! 💼 Productivity meets style in this executive workspace. Smart storage solutions and ergonomic design. #HomeOffice #ProductivitySpace",
      likes: 2156,
      comments: 134,
      timestamp: "12 hours ago",
      location: "Tribeca, NY",
      tags: ["#homeoffice", "#productivity", "#executive"]
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop",
      caption: "Behind the scenes: Material selection day! 🎨 Choosing the perfect textures and finishes for our latest project. The details make all the difference. #BehindTheScenes",
      likes: 1654,
      comments: 78,
      timestamp: "1 day ago",
      location: "Design Studio, NY",
      tags: ["#behindthescenes", "#materials", "#process"]
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop",
      caption: "Client reveal day! 🎉 The joy on our clients' faces when they see their transformed space is why we do what we do. Pure magic! ✨ #ClientReveal #Transformation",
      likes: 4231,
      comments: 287,
      timestamp: "2 days ago",
      location: "Client Home, NY",
      tags: ["#reveal", "#transformation", "#clientjoy"]
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
      caption: "Texture Tuesday! 🖐️ Exploring different materials and finishes that bring depth and character to our designs. Touch is just as important as sight. #TextureTuesday",
      likes: 1876,
      comments: 92,
      timestamp: "3 days ago",
      location: "Material Library, NY",
      tags: ["#texture", "#materials", "#design"]
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop",
      caption: "Lighting makes all the difference! 💡 Strategic placement and layered lighting create ambiance and functionality. Let there be light! #LightingDesign #Ambiance",
      likes: 2543,
      comments: 167,
      timestamp: "4 days ago",
      location: "Project Site, NY",
      tags: ["#lighting", "#ambiance", "#design"]
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="Instagram" size={32} color="var(--color-accent)" />
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">
              Follow Our Journey
            </h2>
          </div>
          <p className="font-inter text-lg text-muted max-w-2xl mx-auto mb-6">
            Get daily inspiration and behind-the-scenes glimpses of our latest transformations
          </p>
          <Button
            variant="outline"
            iconName="ExternalLink"
            iconPosition="right"
            className="border-accent/30 text-accent hover:bg-accent/10"
            onClick={() => window.open('https://instagram.com/hitsperfectinteriors', '_blank')}
          >
            @hitsperfectinteriors
          </Button>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-square cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              {isLoading ? (
                <div className="w-full h-full bg-muted/20 rounded-xl animate-pulse" />
              ) : (
                <>
                  <Image
                    src={post.image}
                    alt={`Instagram post ${post.id}`}
                    className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                    <div className="flex items-center space-x-6 text-white">
                      <div className="flex items-center space-x-2">
                        <Icon name="Heart" size={20} className="fill-current" />
                        <span className="font-inter font-medium">
                          {formatNumber(post.likes)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="MessageCircle" size={20} />
                        <span className="font-inter font-medium">
                          {formatNumber(post.comments)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Post Type Indicator */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Icon name="Image" size={16} color="white" />
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            iconName="Plus"
            iconPosition="left"
            className="border-accent/30 text-accent hover:bg-accent/10"
            onClick={() => window.open('https://instagram.com/hitsperfectinteriors', '_blank')}
          >
            View More on Instagram
          </Button>
        </motion.div>

        {/* Post Modal */}
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-surface rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Post Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-cta rounded-full flex items-center justify-center">
                    <Icon name="Home" size={20} color="var(--color-accent-foreground)" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-foreground">
                      hitsperfectinteriors
                    </h4>
                    <p className="font-inter text-sm text-muted">
                      {selectedPost.location}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2 hover:bg-muted/20 rounded-full transition-colors duration-200"
                >
                  <Icon name="X" size={20} color="var(--color-muted)" />
                </button>
              </div>

              {/* Post Image */}
              <div className="aspect-square">
                <Image
                  src={selectedPost.image}
                  alt={`Instagram post ${selectedPost.id}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Post Actions */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <button className="hover:scale-110 transition-transform duration-200">
                      <Icon name="Heart" size={24} color="var(--color-error)" className="fill-current" />
                    </button>
                    <button className="hover:scale-110 transition-transform duration-200">
                      <Icon name="MessageCircle" size={24} color="var(--color-muted)" />
                    </button>
                    <button className="hover:scale-110 transition-transform duration-200">
                      <Icon name="Send" size={24} color="var(--color-muted)" />
                    </button>
                  </div>
                  <button className="hover:scale-110 transition-transform duration-200">
                    <Icon name="Bookmark" size={24} color="var(--color-muted)" />
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="font-inter font-semibold text-foreground">
                    {formatNumber(selectedPost.likes)} likes
                  </p>
                  <p className="font-inter text-foreground">
                    <span className="font-semibold">hitsperfectinteriors</span>{' '}
                    {selectedPost.caption}
                  </p>
                  <p className="font-inter text-sm text-muted">
                    View all {formatNumber(selectedPost.comments)} comments
                  </p>
                  <p className="font-inter text-xs text-muted uppercase tracking-wide">
                    {selectedPost.timestamp}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default InstagramFeed;