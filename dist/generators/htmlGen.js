"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateHTMLComponent = void 0;
function generateHTMLComponent(componentName, theme = "light", props = {}, styling = "default", responsive = true, accessibility = true) {
    const themeStyles = getThemeStyles(theme);
    const componentProps = generateProps(props);
    const responsiveClasses = responsive ? generateResponsiveClasses() : "";
    const accessibilityProps = accessibility ? generateAccessibilityProps(componentName) : "";
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${componentName} Component</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f5f5f5;
            padding: 20px;
        }
        
        .${componentName.toLowerCase()}-container {
            ${getBaseStyles(theme)}
            ${responsive ? getResponsiveStyles() : ""}
            ${accessibility ? getAccessibilityStyles() : ""}
        }
        
        .demo-section {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .demo-title {
            font-size: 24px;
            font-weight: 600;
            margin-bottom: 20px;
            color: #2c3e50;
        }
        
        .demo-description {
            font-size: 16px;
            color: #666;
            margin-bottom: 30px;
            line-height: 1.6;
        }
        
        .demo-examples {
            display: grid;
            gap: 20px;
            margin-top: 30px;
        }
        
        .example-item {
            padding: 20px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            background: #fafafa;
        }
        
        .example-label {
            font-weight: 600;
            margin-bottom: 10px;
            color: #555;
        }
    </style>
</head>
<body>
    <div class="demo-section">
        <h1 class="demo-title">${componentName} Component</h1>
        <p class="demo-description">
            A modern, accessible ${componentName} component with ${theme} theme styling.
            ${responsive ? 'Fully responsive design.' : ''}
            ${accessibility ? 'Built with accessibility in mind.' : ''}
        </p>
        
        <div class="demo-examples">
            <div class="example-item">
                <div class="example-label">Default ${componentName}</div>
                <div class="${componentName.toLowerCase()}-container" ${accessibilityProps}>
                    Click me!
                </div>
            </div>
            
            <div class="example-item">
                <div class="example-label">Disabled ${componentName}</div>
                <div class="${componentName.toLowerCase()}-container" style="opacity: 0.6; cursor: not-allowed;" aria-disabled="true">
                    Disabled
                </div>
            </div>
            
            <div class="example-item">
                <div class="example-label">Custom Content ${componentName}</div>
                <div class="${componentName.toLowerCase()}-container" ${accessibilityProps}>
                    <strong>Custom</strong> content with <em>formatting</em>
                </div>
            </div>
        </div>
    </div>
    
    <script>
        // Add interactive functionality
        document.addEventListener('DOMContentLoaded', function() {
            const containers = document.querySelectorAll('.${componentName.toLowerCase()}-container');
            
            containers.forEach(container => {
                if (!container.hasAttribute('aria-disabled')) {
                    container.addEventListener('click', function() {
                        alert('${componentName} clicked!');
                    });
                    
                    container.addEventListener('keydown', function(e) {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            this.click();
                        }
                    });
                }
            });
        });
    </script>
</body>
</html>`;
}
exports.generateHTMLComponent = generateHTMLComponent;
function getThemeStyles(theme) {
    const themes = {
        light: {
            backgroundColor: '#ffffff',
            color: '#333333',
            border: '1px solid #e0e0e0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        dark: {
            backgroundColor: '#1a1a1a',
            color: '#ffffff',
            border: '1px solid #333333',
            boxShadow: '0 2px 4px rgba(255,255,255,0.1)'
        },
        colorful: {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#ffffff',
            border: 'none',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
        },
        minimal: {
            backgroundColor: 'transparent',
            color: '#333333',
            border: '1px solid #f0f0f0',
            boxShadow: 'none'
        },
        corporate: {
            backgroundColor: '#f8f9fa',
            color: '#212529',
            border: '1px solid #dee2e6',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
        },
        creative: {
            background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
            color: '#ffffff',
            border: 'none',
            boxShadow: '0 8px 32px rgba(255, 107, 107, 0.3)'
        }
    };
    return themes[theme] || themes.light;
}
function getBaseStyles(theme) {
    const themeStyles = getThemeStyles(theme);
    return `padding: 16px;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-size: 14px;
    line-height: 1.5;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    cursor: pointer;
    user-select: none;
    
    color: ${themeStyles.color};
    border: ${themeStyles.border};
    box-shadow: ${themeStyles.boxShadow};
    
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
    }`;
}
function getResponsiveStyles() {
    return `@media (max-width: 768px) {
      padding: 12px;
      font-size: 12px;
      min-height: 40px;
    }
    
    @media (max-width: 480px) {
      padding: 8px;
      font-size: 11px;
      min-height: 36px;
    }`;
}
function getAccessibilityStyles() {
    return `&:focus-visible {
      outline: 2px solid #007bff;
      outline-offset: 2px;
    }
    
    &[aria-disabled="true"] {
      opacity: 0.6;
      cursor: not-allowed;
    }`;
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
    return `@media (max-width: 768px) {
      padding: 12px;
      font-size: 12px;
    }
    
    @media (max-width: 480px) {
      padding: 8px;
      font-size: 11px;
    }`;
}
function generateAccessibilityProps(componentName = 'Component') {
    return `role="button"
    tabindex="0"
    aria-label="${componentName} component"`;
}
