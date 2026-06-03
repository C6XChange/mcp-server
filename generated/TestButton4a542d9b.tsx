import React from 'react';
import './TestButton.css';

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
      
    aria-label="TestButton component"
    aria-disabled={disabled}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled && onClick) onClick();
      }
    }}
      style={{
        ...themeStyles,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        
    '@media (max-width: 768px)': {
      padding: '12px',
      fontSize: '12px'
    },
    '@media (max-width: 480px)': {
      padding: '8px',
      fontSize: '11px'
    }
      }}
    >
      {children}
    </div>
  );
};

export default TestButton;

// CSS Styles
const styles = `
.testbutton-container {
  
    padding: 16px;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    
    &:active {
      transform: translateY(0);
    }
    
    &:focus {
      outline: 2px solid #007bff;
      outline-offset: 2px;
    }
  
  
    @media (max-width: 768px) {
      padding: 12px;
      font-size: 12px;
      min-height: 40px;
    }
    
    @media (max-width: 480px) {
      padding: 8px;
      font-size: 11px;
      min-height: 36px;
    }
  
  
    &:focus-visible {
      outline: 2px solid #007bff;
      outline-offset: 2px;
    }
    
    &[aria-disabled="true"] {
      opacity: 0.6;
      cursor: not-allowed;
    }
  
}
`;