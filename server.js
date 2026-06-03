const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs-extra');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Create output directory for generated components
const outputDir = path.join(__dirname, 'generated');
fs.ensureDirSync(outputDir);

// Simple component generator
function generateReactComponent(componentName, theme = 'light', props = {}, styling = 'default', responsive = true, accessibility = true) {
  const themeStyles = getThemeStyles(theme);
  
  return `import React from 'react';

interface ${componentName}Props {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const ${componentName}: React.FC<${componentName}Props> = ({
  children,
  className = '',
  onClick,
  disabled = false,
  ...props
}) => {
  return (
    <div 
      className={\`${componentName.toLowerCase()}-container \${className}\`}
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
        ${responsive ? `
        '@media (max-width: 768px)': {
          padding: '12px',
          fontSize: '12px',
          minHeight: '40px'
        },
        '@media (max-width: 480px)': {
          padding: '8px',
          fontSize: '11px',
          minHeight: '36px'
        }` : ''}
      }}
    >
      {children}
    </div>
  );
};

export default ${componentName};`;
}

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

// Routes
app.post("/mcp/generateComponent", async (req, res) => {
  try {
    const { 
      component, 
      framework, 
      theme, 
      props = {}, 
      styling = "default",
      responsive = true,
      accessibility = true 
    } = req.body;

    if (!component || !framework) {
      return res.status(400).json({ 
        error: "Component name and framework are required" 
      });
    }

    let code = "";
    let fileExtension = "";
    let dependencies = [];

    switch (framework.toLowerCase()) {
      case "react":
        code = generateReactComponent(component, theme, props, styling, responsive, accessibility);
        fileExtension = "tsx";
        dependencies = ["react", "react-dom"];
        break;
      default:
        return res.status(400).json({ 
          error: `Framework ${framework} not supported yet` 
        });
    }

    // Generate unique ID for this component
    const componentId = uuidv4();
    const fileName = `${component}${componentId.slice(0, 8)}.${fileExtension}`;
    const outputPath = path.join(outputDir, fileName);

    // Save the generated component
    await fs.writeFile(outputPath, code, 'utf8');

    res.json({ 
      success: true,
      componentId,
      fileName,
      code,
      framework,
      dependencies,
      downloadUrl: `/generated/${fileName}`,
      metadata: {
        generatedAt: new Date().toISOString(),
        componentName: component,
        theme,
        styling,
        responsive,
        accessibility
      }
    });

  } catch (error) {
    console.error('Error generating component:', error);
    res.status(500).json({ 
      error: "Failed to generate component",
      details: error.message
    });
  }
});

// Get available frameworks
app.get("/mcp/frameworks", (req, res) => {
  res.json({
    frameworks: [
      { name: "react", displayName: "React", description: "Modern React components with TypeScript" },
      { name: "vue", displayName: "Vue.js", description: "Vue 3 components with Composition API" },
      { name: "html", displayName: "HTML/CSS", description: "Pure HTML with modern CSS" },
      { name: "tailwind", displayName: "Tailwind CSS", description: "React components with Tailwind CSS" },
      { name: "material-ui", displayName: "Material-UI", description: "Google Material Design components" },
      { name: "antd", displayName: "Ant Design", description: "Enterprise-class UI design language" },
      { name: "chakra", displayName: "Chakra UI", description: "Simple, modular and accessible component library" }
    ]
  });
});

// Get available themes
app.get("/mcp/themes", (req, res) => {
  res.json({
    themes: [
      { name: "light", displayName: "Light Theme", description: "Clean and bright design" },
      { name: "dark", displayName: "Dark Theme", description: "Modern dark mode design" },
      { name: "colorful", displayName: "Colorful", description: "Vibrant and colorful design" },
      { name: "minimal", displayName: "Minimal", description: "Clean and minimal design" },
      { name: "corporate", displayName: "Corporate", description: "Professional business design" },
      { name: "creative", displayName: "Creative", description: "Artistic and creative design" }
    ]
  });
});

// Get component templates
app.get("/mcp/templates", (req, res) => {
  res.json({
    templates: [
      { name: "button", displayName: "Button", description: "Interactive button component" },
      { name: "card", displayName: "Card", description: "Content container with header and body" },
      { name: "form", displayName: "Form", description: "Input form with validation" },
      { name: "modal", displayName: "Modal", description: "Overlay dialog component" },
      { name: "navbar", displayName: "Navigation Bar", description: "Top navigation component" },
      { name: "sidebar", displayName: "Sidebar", description: "Side navigation component" },
      { name: "table", displayName: "Table", description: "Data table with sorting and filtering" },
      { name: "dashboard", displayName: "Dashboard", description: "Complete dashboard layout" },
      { name: "landing", displayName: "Landing Page", description: "Marketing landing page" },
      { name: "profile", displayName: "Profile Page", description: "User profile page" }
    ]
  });
});

// List generated components
app.get("/mcp/components", async (req, res) => {
  try {
    const files = await fs.readdir(outputDir);
    const components = files.map(file => ({
      fileName: file,
      downloadUrl: `/generated/${file}`,
      size: fs.statSync(path.join(outputDir, file)).size,
      created: fs.statSync(path.join(outputDir, file)).birthtime
    }));
    
    res.json({ components });
  } catch (error) {
    res.status(500).json({ error: "Failed to list components" });
  }
});

// Delete component
app.delete("/mcp/components/:fileName", async (req, res) => {
  try {
    const { fileName } = req.params;
    const filePath = path.join(outputDir, fileName);
    
    if (await fs.pathExists(filePath)) {
      await fs.remove(filePath);
      res.json({ success: true, message: "Component deleted successfully" });
    } else {
      res.status(404).json({ error: "Component not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete component" });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    status: "healthy", 
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Serve generated files
app.use("/generated", express.static(outputDir));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 MCP UI Designer Server running at http://localhost:${PORT}`);
  console.log(`📁 Generated components will be saved to: ${outputDir}`);
  console.log(`�� Health check: http://localhost:${PORT}/health`);
});
