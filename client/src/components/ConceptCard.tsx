import React from 'react';

interface ConceptCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  color?: 'primary' | 'accent' | 'secondary';
  className?: string;
}

/**
 * Component for displaying key concepts
 * Design: Academic Elegance with warm tones
 */
export const ConceptCard: React.FC<ConceptCardProps> = ({
  title,
  description,
  icon,
  color = 'primary',
  className = '',
}) => {
  const colorClasses = {
    primary: 'border-primary bg-primary/5',
    accent: 'border-accent bg-accent/5',
    secondary: 'border-secondary bg-secondary/5',
  };

  return (
    <div
      className={`
        border-l-4 rounded-lg p-6
        transition-all duration-300 hover:shadow-md
        ${colorClasses[color]}
        ${className}
      `}
    >
      <div className="flex gap-4">
        {icon && (
          <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
            {icon}
          </div>
        )}
        <div className="flex-1">
          <h3 className="font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConceptCard;
