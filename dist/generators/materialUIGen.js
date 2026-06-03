"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateMaterialUIComponent = void 0;
function generateMaterialUIComponent(componentName, theme = "light", props = {}, styling = "default", responsive = true, accessibility = true) {
    // Helper functions are defined within this scope to avoid reference errors
    function getThemeConfig(theme) {
        // Placeholder: return theme config object based on theme string
        return {};
    }
    function generateProps(props) {
        // Placeholder: return stringified props or props object
        return props;
    }
    function generateResponsiveClasses() {
        // Placeholder: return responsive class string
        return "";
    }
    function generateAccessibilityProps() {
        // Placeholder: return accessibility props string
        return "";
    }
    const themeConfig = getThemeConfig(theme);
    const componentProps = generateProps(props);
    const responsiveClasses = responsive ? generateResponsiveClasses() : "";
    const accessibilityProps = accessibility ? generateAccessibilityProps() : "";
    return `import React from 'react';
import { 
  Button, 
  Card, 
  CardContent, 
  Typography, 
  Box,
  useTheme,
  useMediaQuery,
  alpha
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { ${componentName}Props } from './types';

const Styled${componentName} = styled(Button)(({ theme }) => {
  let styles = {};
  // Add main styled component styles if function exists
  if (typeof getStyledComponentStyles === 'function') {
    Object.assign(styles, getStyledComponentStyles(theme));
  }
  // Add responsive styles if enabled and function exists
  if (responsive && typeof getResponsiveStyles === 'function') {
    Object.assign(styles, getResponsiveStyles(theme));
  }
  // Add accessibility styles if enabled and function exists
  if (accessibility && typeof getAccessibilityStyles === 'function') {
    Object.assign(styles, getAccessibilityStyles(theme));
  }
  return styles;
});

const ${componentName}: React.FC<${componentName}Props> = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
  className,
  ...props
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  return (
    <Styled${componentName}
      variant={variant}
      color={color}
      size={size}
      disabled={disabled}
      fullWidth={fullWidth}
      startIcon={startIcon}
      endIcon={endIcon}
      onClick={onClick}
      className={className}
      ${accessibilityProps}
      {...props}
    >
      {children}
    </Styled${componentName}>
  );
};

export default ${componentName};`;
}
exports.generateMaterialUIComponent = generateMaterialUIComponent;
// Theme configuration
function getThemeConfig(theme) {
    const themes = {
        light: {
            palette: {
                primary: { main: '#1976d2' },
                secondary: { main: '#dc004e' },
                background: { default: '#ffffff' },
                text: { primary: '#333333' }
            }
        },
        dark: {
            palette: {
                primary: { main: '#90caf9' },
                secondary: { main: '#f48fb1' },
                background: { default: '#121212' },
                text: { primary: '#ffffff' }
            }
        },
        colorful: {
            palette: {
                primary: { main: '#9c27b0' },
                secondary: { main: '#ff4081' },
                background: { default: '#fafafa' },
                text: { primary: '#333333' }
            }
        },
        minimal: {
            palette: {
                primary: { main: '#000000' },
                secondary: { main: '#666666' },
                background: { default: '#ffffff' },
                text: { primary: '#000000' }
            }
        },
        corporate: {
            palette: {
                primary: { main: '#1e3a8a' },
                secondary: { main: '#64748b' },
                background: { default: '#f8fafc' },
                text: { primary: '#1e293b' }
            }
        },
        creative: {
            palette: {
                primary: { main: '#ff6b6b' },
                secondary: { main: '#4ecdc4' },
                background: { default: '#fff5f5' },
                text: { primary: '#2d3748' }
            }
        }
    };
    return themes[theme] || themes.light;
}
function getStyledComponentStyles(theme) {
    const themeConfig = getThemeConfig(theme);
    return {
        minHeight: 44,
        borderRadius: 8,
        textTransform: 'none',
        fontWeight: 500,
        boxShadow: 'theme.shadows[2]',
        transition: 'theme.transitions.create([\'all\'], { duration: theme.transitions.duration.standard })',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 'theme.shadows[4]',
        },
        '&:active': {
            transform: 'translateY(0)',
        },
        '&:focus': {
            outline: '2px solid theme.palette.primary.main',
            outlineOffset: 2,
        },
        ...(themeConfig.palette.primary.main && {
            backgroundColor: themeConfig.palette.primary.main,
            color: themeConfig.palette.text?.primary || '#fff',
        })
    };
}
function getResponsiveStyles(theme) {
    return {
        [theme.breakpoints.down('sm')]: {
            minHeight: 36,
            fontSize: '0.875rem',
            padding: theme.spacing(1, 2),
        },
        [theme.breakpoints.down('xs')]: {
            minHeight: 32,
            fontSize: '0.75rem',
            padding: 'theme.spacing(0.5, 1.5)',
        },
    };
}
function getAccessibilityStyles() {
    return {
        '&:focus-visible': {
            outline: '2px solid theme.palette.primary.main',
            outlineOffset: 2,
        },
        '&[aria-disabled="true"]': {
            opacity: 0.6,
            cursor: 'not-allowed',
        },
    };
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
    return `[theme.breakpoints.down('sm')]: {
      minHeight: 36,
      fontSize: '0.875rem',
    },
    [theme.breakpoints.down('xs')]: {
      minHeight: 32,
      fontSize: '0.75rem',
    }`;
}
function generateAccessibilityProps(componentName = 'Component') {
    return `aria-label="${componentName} component"
    aria-disabled={disabled}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled && onClick) onClick();
      }
    }}`;
}
exports.default = generateMaterialUIComponent;
