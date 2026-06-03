"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTailwindCSS = void 0;
function generateTailwindCSS(componentName, theme = "light", props = {}, styling = "default", responsive = true, accessibility = true) {
    const themeClasses = getThemeClasses(theme);
    const componentProps = generateProps(props);
    const responsiveClasses = responsive ? generateResponsiveClasses() : "";
    const accessibilityProps = accessibility ? generateAccessibilityProps() : "";
    return `import React from 'react';

interface ${componentName}Props {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  ${componentProps}
}

const ${componentName}: React.FC<${componentName}Props> = ({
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
      className={\`\${baseClasses} \${variantClasses} \${sizeClasses} \${stateClasses} \${responsiveClasses} \${className}\`}
      onClick={!disabled ? onClick : undefined}
      role="button"
      tabIndex={!disabled ? 0 : -1}
      ${accessibilityProps}
    >
      {children}
    </div>
  );
};

// Variant styles
function getVariantClasses(variant: string) {
  const variants = {
    primary: '${themeClasses.primary}',
    secondary: '${themeClasses.secondary}',
    outline: '${themeClasses.outline}',
    ghost: '${themeClasses.ghost}'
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
  return \`
    inline-flex items-center justify-center
    font-medium rounded-lg
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:pointer-events-none
    select-none
    ${accessibility ? 'focus:ring-blue-500 focus:ring-opacity-50' : ''}
  \`;
}

export default ${componentName};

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

export { tailwindConfig };`;
    function getThemeClasses(theme) {
        const themes = {
            light: {
                primary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg',
                secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-sm hover:shadow-md',
                outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50',
                ghost: 'text-blue-500 hover:bg-blue-50'
            },
            dark: {
                primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl',
                secondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200 shadow-md hover:shadow-lg',
                outline: 'border-2 border-blue-400 text-blue-400 hover:bg-blue-900',
                ghost: 'text-blue-400 hover:bg-blue-900'
            },
            colorful: {
                primary: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl',
                secondary: 'bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white shadow-md hover:shadow-lg',
                outline: 'border-2 border-purple-500 text-purple-500 hover:bg-purple-50',
                ghost: 'text-purple-500 hover:bg-purple-50'
            },
            minimal: {
                primary: 'bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 shadow-sm hover:shadow-md',
                secondary: 'bg-transparent hover:bg-gray-100 text-gray-600',
                outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
                ghost: 'text-gray-600 hover:bg-gray-100'
            },
            corporate: {
                primary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg',
                secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800 shadow-sm hover:shadow-md',
                outline: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50',
                ghost: 'text-indigo-600 hover:bg-indigo-50'
            },
            creative: {
                primary: 'bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl',
                secondary: 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white shadow-md hover:shadow-lg',
                outline: 'border-2 border-pink-500 text-pink-500 hover:bg-pink-50',
                ghost: 'text-pink-500 hover:bg-pink-50'
            }
        };
        return themes[theme] || themes.light;
    }
    function generateProps(props) {
        return Object.keys(props).map(key => {
            const value = props[key];
            const type = typeof value === 'string' ? 'string' :
                typeof value === 'number' ? 'number' :
                    typeof value === 'boolean' ? 'boolean' : 'any';
            return `${key}?: ${type};`;
        }).join('\n  ');
    }
    function generateResponsiveClasses() {
        return `
    sm:px-3 sm:py-2 sm:text-sm
    md:px-4 md:py-3 md:text-base
    lg:px-6 lg:py-4 lg:text-lg`;
    }
    function generateAccessibilityProps() {
        return `
    aria-label="${componentName} component"
    aria-disabled={disabled}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled && onClick) onClick();
      }
    }}`;
    }
}
exports.generateTailwindCSS = generateTailwindCSS;
