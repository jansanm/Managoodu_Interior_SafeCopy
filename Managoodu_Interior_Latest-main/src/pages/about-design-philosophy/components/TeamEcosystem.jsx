import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TeamEcosystem = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Founder & Creative Director",
      specialization: "Luxury Residential Design",
      experience: "15+ Years",
      philosophy: "Spaces should tell stories, not just showcase trends. I believe in creating environments that evolve with their inhabitants.",
      signature: "Sophisticated minimalism with bold artistic elements",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop",
      achievements: ["Interior Design Hall of Fame 2023", "Luxury Living Award Winner", "Featured in Architectural Digest"],
      expertise: ["Residential Design", "Space Planning", "Art Curation"]
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "Senior Design Architect",
      specialization: "Modern & Contemporary Spaces",
      experience: "12+ Years",
      philosophy: "Form follows function, but beauty makes it memorable. Every line should serve both purpose and aesthetic.",
      signature: "Clean lines with unexpected textural contrasts",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      achievements: ["AIA Design Excellence Award", "Sustainable Design Leader", "Published in Dezeen Magazine"],
      expertise: ["Architectural Integration", "Sustainable Design", "Smart Home Technology"]
    },
    {
      id: 3,
      name: "Isabella Rodriguez",
      role: "Color & Material Specialist",
      specialization: "Luxury Finishes & Textures",
      experience: "10+ Years",
      philosophy: "Color is emotion made visible. The right palette can transform not just a space, but how you feel within it.",
      signature: "Rich, layered palettes with artisanal textures",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      achievements: ["Color Marketing Group Recognition", "Luxury Materials Expert", "International Design Award"],
      expertise: ["Color Psychology", "Material Sourcing", "Artisan Partnerships"]
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Project Director",
      specialization: "Large-Scale Renovations",
      experience: "14+ Years",
      philosophy: "Great design is nothing without flawless execution. Every detail matters, every timeline is sacred.",
      signature: "Seamless project orchestration with zero compromise",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      achievements: ["Project Management Excellence", "Client Satisfaction Leader", "Industry Innovation Award"],
      expertise: ["Project Management", "Vendor Relations", "Quality Control"]
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-1 bg-cta rounded-full"></div>
            <span className="font-inter text-sm font-medium text-cta uppercase tracking-wider">
              Our Team
            </span>
            <div className="w-12 h-1 bg-cta rounded-full"></div>
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary">
            Creative Ecosystem
          </h2>
          <p className="font-inter text-lg text-muted max-w-3xl mx-auto leading-relaxed">
            Meet the passionate professionals who bring your vision to life. Each team member brings unique expertise and a shared commitment to design excellence.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="group bg-background rounded-2xl shadow-elevation border border-border/20 overflow-hidden hover:shadow-lg transition-all duration-500"
            >
              {/* Header */}
              <div className="relative p-8 pb-0">
                <div className="flex items-start space-x-6">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shadow-elevation">
                      <Image
                        src={member.image}
                        alt={`${member.name} - ${member.role}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-elevation">
                      <Icon name="Star" size={14} className="text-accent-foreground" />
                    </div>
                  </div>

                  {/* Basic Info */}
                  <div className="flex-1">
                    <h3 className="font-playfair text-xl font-semibold text-primary mb-1">
                      {member.name}
                    </h3>
                    <p className="font-inter text-sm font-medium text-accent mb-2">
                      {member.role}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-muted">
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{member.experience}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Award" size={12} />
                        <span>{member.specialization}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Philosophy */}
              <div className="px-8 py-6">
                <div className="bg-accent/5 p-4 rounded-lg border-l-3 border-accent">
                  <p className="font-inter text-sm text-foreground italic leading-relaxed">
                    "{member.philosophy}"
                  </p>
                </div>
              </div>

              {/* Signature Style */}
              <div className="px-8 pb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Palette" size={16} className="text-cta" />
                  <span className="font-inter text-sm font-medium text-primary">Signature Style</span>
                </div>
                <p className="font-inter text-sm text-muted">{member.signature}</p>
              </div>

              {/* Expertise Tags */}
              <div className="px-8 pb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Target" size={16} className="text-success" />
                  <span className="font-inter text-sm font-medium text-primary">Core Expertise</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="font-inter text-xs font-medium text-success bg-success/10 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="px-8 pb-8">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Trophy" size={16} className="text-warning" />
                  <span className="font-inter text-sm font-medium text-primary">Recent Achievements</span>
                </div>
                <ul className="space-y-2">
                  {member.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start space-x-2">
                      <Icon name="CheckCircle" size={12} className="text-warning mt-0.5 flex-shrink-0" />
                      <span className="font-inter text-xs text-muted leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-16 bg-gradient-to-r from-accent/5 via-cta/5 to-success/5 rounded-2xl p-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Icon name="Users" size={20} className="text-accent" />
              </div>
              <div className="font-playfair text-2xl font-bold text-primary">20+</div>
              <div className="font-inter text-sm text-muted">Team Members</div>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-cta/10 rounded-lg flex items-center justify-center mx-auto">
                <Icon name="Award" size={20} className="text-cta" />
              </div>
              <div className="font-playfair text-2xl font-bold text-primary">150+</div>
              <div className="font-inter text-sm text-muted">Years Combined Experience</div>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto">
                <Icon name="Star" size={20} className="text-success" />
              </div>
              <div className="font-playfair text-2xl font-bold text-primary">50+</div>
              <div className="font-inter text-sm text-muted">Industry Awards</div>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto">
                <Icon name="Heart" size={20} className="text-warning" />
              </div>
              <div className="font-playfair text-2xl font-bold text-primary">98%</div>
              <div className="font-inter text-sm text-muted">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamEcosystem;