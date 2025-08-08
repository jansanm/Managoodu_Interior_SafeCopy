import React from 'react';

import Icon from '../../../components/AppIcon';

const FounderStory = () => {
  const milestones = [
    {
      year: "2008",
      title: "The Beginning",
      description: "Started as an architectural consultant with a vision to transform how people experience their living spaces."
    },
    {
      year: "2012",
      title: "First Recognition",
      description: "Won \'Emerging Designer of the Year\' for innovative approach to sustainable luxury design."
    },
    {
      year: "2016",
      title: "Studio Expansion",
      description: "Opened flagship design studio and expanded team to include specialized craftspeople and artisans."
    },
    {
      year: "2020",
      title: "Digital Innovation",
      description: "Launched virtual design consultation platform, making luxury design accessible nationwide."
    },
    {
      year: "2024",
      title: "Industry Leadership",
      description: "Recognized as one of the top 10 interior design studios, with projects featured in major publications."
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-1 bg-cta rounded-full"></div>
                <span className="font-inter text-sm font-medium text-cta uppercase tracking-wider">
                  Founder's Journey
                </span>
              </div>
              <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary">
                From Vision to
                <span className="block text-cta">Transformation</span>
              </h2>
            </div>

            <div className="space-y-6">
              <p className="font-inter text-lg text-foreground leading-relaxed">
                Sarah Mitchell's journey into interior design began not in a classroom, but in her grandmother's Victorian home, where she first understood that spaces hold memories, emotions, and the power to transform lives.
              </p>
              
              <p className="font-inter text-base text-muted leading-relaxed">
                After completing her Master's in Architecture from Parsons School of Design, Sarah spent five years working with renowned architectural firms in New York and Milan. However, she felt something was missing—the human element, the emotional connection between people and their spaces.
              </p>

              <p className="font-inter text-base text-muted leading-relaxed">
                "I realized that architecture creates the bones, but interior design breathes life into spaces. It's where functionality meets emotion, where personal stories unfold daily," Sarah reflects on her transition from architecture to interior design.
              </p>
            </div>

            {/* Philosophy Quote */}
            <div className="bg-accent/5 p-8 rounded-xl border-l-4 border-accent">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="Heart" size={20} className="text-accent" />
                </div>
                <div>
                  <blockquote className="font-playfair text-xl text-primary italic leading-relaxed mb-3">
                    "Every space has a soul waiting to be discovered. Our role is to listen, understand, and translate dreams into living reality."
                  </blockquote>
                  <cite className="font-inter text-sm text-muted">— Sarah Mitchell, Founder & Creative Director</cite>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="font-playfair text-2xl font-semibold text-primary">Our Journey</h3>
              <p className="font-inter text-muted">Key milestones that shaped HitsPerfect Interiors</p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-cta to-success"></div>

              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start space-x-6">
                    {/* Timeline Dot */}
                    <div className="relative z-10 w-12 h-12 bg-surface border-4 border-accent rounded-full flex items-center justify-center shadow-elevation">
                      <span className="font-inter text-xs font-bold text-accent">{milestone.year.slice(-2)}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <div className="bg-surface p-6 rounded-xl shadow-elevation border border-border/20 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-playfair text-lg font-semibold text-primary">{milestone.title}</h4>
                          <span className="font-inter text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                            {milestone.year}
                          </span>
                        </div>
                        <p className="font-inter text-sm text-muted leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;