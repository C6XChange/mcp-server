import React from 'react';

interface modalProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  
}

const modal: React.FC<modalProps> = ({
  children,
  className = '',
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const baseClasses = getBaseClasses();
  const variantClasses = getVariantClasses(variant);
  const sizeClasses = getSizeClasses(size);
  const stateClasses = disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95';
  // responsiveClasses is already a string, no need for template literal
  
  return (
    <div 
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${stateClasses} ${responsiveClasses} ${className}`}
      onClick={!disabled ? onClick : undefined}
      role="button"
      tabIndex={!disabled ? 0 : -1}
      
    aria-label="modal component"
    aria-disabled={disabled}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled && onClick) onClick();
      }
    }}
    >
      {children}
    </div>
  );
};

// Variant styles
function getVariantClasses(variant: string) {
  const variants = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-sm hover:shadow-md',
    outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50',
    ghost: 'text-blue-500 hover:bg-blue-50'
  };
  return variants[variant as keyof typeof variants] || variants.primary;
}

// Size styles
function getSizeClasses(size: string) {
  const sizes = {
    sm: 'px-3 py-2 text-sm min-h-8',
    md: 'px-4 py-3 text-base min-h-10',
    lg: 'px-6 py-4 text-lg min-h-12'
  };
  return sizes[size as keyof typeof sizes] || sizes.md;
}

// Base classes
function getBaseClasses() {
  return `
    inline-flex items-center justify-center
    font-medium rounded-lg
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:pointer-events-none
    select-none
    focus:ring-blue-500 focus:ring-opacity-50
  `;
}

export default modal;

// Tailwind config example
const tailwindConfig = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8'
        }
      },
      animation: {
        'bounce-subtle': 'bounce 1s infinite',
        'pulse-slow': 'pulse 3s infinite'
      }
    }
  }
};

export { tailwindConfig };