import React from 'react';

interface TestButtonProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const TestButton: React.FC<TestButtonProps> = ({
  children,
  className = '',
  onClick,
  disabled = false,
  ...props
}) => {
  return (
    <div 
      className={`testbutton-container ${className}`}
      onClick={!disabled ? onClick : undefined}
      role="button"
      tabIndex={!disabled ? 0 : -1}
      style={{
        ...themeStyles,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        padding: '16px',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '14px',
        lineHeight: 1.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '44px',
        
        '@media (max-width: 768px)': {
          padding: '12px',
          fontSize: '12px',
          minHeight: '40px'
        },
        '@media (max-width: 480px)': {
          padding: '8px',
          fontSize: '11px',
          minHeight: '36px'
        }
      }}
    >
      {children}
    </div>
  );
};

export default TestButton;