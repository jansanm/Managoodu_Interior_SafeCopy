import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const QuestionCard = ({ question, onAnswer, selectedAnswer }) => {
  const renderOptions = () => {
    switch (question.type) {
      case 'color-palette':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => onAnswer(option.id)}
                className={`group relative p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                  selectedAnswer === option.id
                    ? 'border-accent shadow-elevation bg-accent/5'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <div className="flex space-x-2 mb-3">
                  {option.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-full border border-border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <h4 className="font-medium text-foreground text-left">{option.name}</h4>
                <p className="text-sm text-muted text-left mt-1">{option.description}</p>
                {selectedAnswer === option.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="var(--color-accent-foreground)" />
                  </div>
                )}
              </button>
            ))}
          </div>
        );

      case 'visual-preference':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => onAnswer(option.id)}
                className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                  selectedAnswer === option.id
                    ? 'border-accent shadow-elevation'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={option.image}
                    alt={option.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 bg-surface">
                  <h4 className="font-medium text-foreground text-left">{option.name}</h4>
                  <p className="text-sm text-muted text-left mt-1">{option.description}</p>
                </div>
                {selectedAnswer === option.id && (
                  <div className="absolute top-3 right-3 w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-lg">
                    <Icon name="Check" size={16} color="var(--color-accent-foreground)" />
                  </div>
                )}
              </button>
            ))}
          </div>
        );

      case 'lifestyle':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => onAnswer(option.id)}
                className={`group p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 text-left ${
                  selectedAnswer === option.id
                    ? 'border-accent shadow-elevation bg-accent/5'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${selectedAnswer === option.id ? 'bg-accent text-accent-foreground' : 'bg-muted/20 text-muted'}`}>
                    <Icon name={option.icon} size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-2">{option.name}</h4>
                    <p className="text-sm text-muted">{option.description}</p>
                  </div>
                </div>
                {selectedAnswer === option.id && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="var(--color-accent-foreground)" />
                  </div>
                )}
              </button>
            ))}
          </div>
        );

      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => onAnswer(option.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                  selectedAnswer === option.id
                    ? 'border-accent shadow-elevation bg-accent/5'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">{option.name}</h4>
                    {option.description && (
                      <p className="text-sm text-muted mt-1">{option.description}</p>
                    )}
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === option.id
                      ? 'border-accent bg-accent' :'border-border'
                  }`}>
                    {selectedAnswer === option.id && (
                      <Icon name="Check" size={14} color="var(--color-accent-foreground)" />
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-playfair font-semibold text-foreground mb-4">
          {question.title}
        </h2>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          {question.description}
        </p>
      </div>

      {renderOptions()}
    </div>
  );
};

export default QuestionCard;