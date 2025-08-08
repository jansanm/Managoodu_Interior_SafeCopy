import React from 'react';
import { motion } from 'framer-motion';

const ClientsSection = () => {
  const clients = [
    { id: 1, name: 'TechCorp Solutions', logo: '🏢' },
    { id: 2, name: 'Global Innovations', logo: '🌍' },
    { id: 3, name: 'Creative Studios', logo: '🎨' },
    { id: 4, name: 'Luxury Estates', logo: '🏰' },
    { id: 5, name: 'Modern Living', logo: '🏠' },
    { id: 6, name: 'Design Hub', logo: '✨' },
    { id: 7, name: 'Premium Homes', logo: '🏡' },
    { id: 8, name: 'Elite Interiors', logo: '💎' },
    { id: 9, name: 'Urban Spaces', logo: '🏙️' },
    { id: 10, name: 'Heritage Properties', logo: '🏛️' },
    { id: 11, name: 'Contemporary Living', logo: '🏘️' },
    { id: 12, name: 'Artisan Homes', logo: '🎭' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Clients
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by leading companies and organizations across India
          </p>
        </motion.div>

        {/* Scrolling Clients Container */}
        <div className="relative overflow-hidden">
          {/* Gradient Overlays for Smooth Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-amber-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-amber-50 to-transparent z-10" />

          {/* Scrolling Animation */}
          <motion.div
            animate={{
              x: [0, -1000],
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex space-x-8"
          >
            {/* First Set of Clients */}
            {clients.map((client) => (
              <motion.div
                key={client.id}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className="flex-shrink-0"
              >
                <div className="bg-white rounded-xl shadow-lg p-6 w-48 h-24 flex items-center justify-center border border-amber-100 hover:border-amber-200 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-3xl mb-2">{client.logo}</div>
                    <p className="font-inter text-sm font-medium text-gray-700">{client.name}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Duplicate Set for Seamless Loop */}
            {clients.map((client) => (
              <motion.div
                key={`duplicate-${client.id}`}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className="flex-shrink-0"
              >
                <div className="bg-white rounded-xl shadow-lg p-6 w-48 h-24 flex items-center justify-center border border-amber-100 hover:border-amber-200 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-3xl mb-2">{client.logo}</div>
                    <p className="font-inter text-sm font-medium text-gray-700">{client.name}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-100">
            <div className="text-3xl font-bold text-accent mb-2">500+</div>
            <p className="font-inter text-gray-600">Happy Clients</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-100">
            <div className="text-3xl font-bold text-accent mb-2">15+</div>
            <p className="font-inter text-gray-600">Years Experience</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-100">
            <div className="text-3xl font-bold text-accent mb-2">1000+</div>
            <p className="font-inter text-gray-600">Projects Completed</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection; 