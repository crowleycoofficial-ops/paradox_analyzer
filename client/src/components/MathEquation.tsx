import React from 'react';

interface MathEquationProps {
  latex: string;
  display?: boolean;
  className?: string;
}

/**
 * Component for rendering mathematical equations
 * Uses a simple approach with styled text representation
 * In production, you might want to use KaTeX or MathJax
 */
export const MathEquation: React.FC<MathEquationProps> = ({
  latex,
  display = false,
  className = '',
}) => {
  return (
    <div
      className={`
        ${display ? 'my-6 p-4 bg-secondary/5 rounded-lg' : 'inline'}
        font-mono text-sm text-primary
        ${className}
      `}
    >
      <code>{latex}</code>
    </div>
  );
};

export default MathEquation;
