import { Router } from "express";
import { generateReactComponent } from "./generators/reactGen";
import { generateVueComponent } from "./generators/vueGen";
import { generateHTMLComponent } from "./generators/htmlGen";
import { generateTailwindCSS } from "./generators/tailwindGen";
import { generateMaterialUIComponent } from "./generators/materialUIGen";

import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs-extra';
import path from 'path';

const router = Router();

// Component generation endpoint
router.post("/generateComponent", async (req, res) => {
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
    let dependencies: string[] = [];

    switch (framework.toLowerCase()) {
      case "react":
        code = generateReactComponent(component, theme, props, styling, responsive, accessibility);
        fileExtension = "tsx";
        dependencies = ["react", "react-dom"];
        break;
      case "vue":
        code = generateVueComponent(component, theme, props, styling, responsive, accessibility);
        fileExtension = "vue";
        dependencies = ["vue"];
        break;
      case "html":
        code = generateHTMLComponent(component, theme, props, styling, responsive, accessibility);
        fileExtension = "html";
        dependencies = [];
        break;
      case "tailwind":
        code = generateTailwindCSS(component, theme, props, styling, responsive, accessibility);
        fileExtension = "tsx";
        dependencies = ["react", "react-dom", "tailwindcss"];
        break;
      case "material-ui":
        code = generateMaterialUIComponent(component, theme, props, styling, responsive, accessibility);
        fileExtension = "tsx";
        dependencies = ["react", "react-dom", "@mui/material", "@emotion/react", "@emotion/styled"];
        break;
      default:
        return res.status(400).json({ 
          error: `Framework ${framework} not supported` 
        });
    }

    // Generate unique ID for this component
    const componentId = uuidv4();
    const fileName = `${component}${componentId.slice(0, 8)}.${fileExtension}`;
    const outputPath = path.join(__dirname, '../generated', fileName);

    // Save the generated component
    await fs.writeFile(outputPath, code, 'utf8');

    // Create component data object
    const componentData = {
      success: true,
      componentId,
      fileName,
      code,
      framework,
      dependencies: dependencies as string[],
      downloadUrl: `/generated/${fileName}`,
      metadata: {
        generatedAt: new Date().toISOString(),
        componentName: component,
        theme,
        styling,
        responsive,
        accessibility
      }
    };

    // Save component metadata
    const metadataFile = path.join(__dirname, '../generated', 'components.json');
    let components = [];
    
    if (await fs.pathExists(metadataFile)) {
      components = await fs.readJson(metadataFile);
    }
    
    components.unshift(componentData); // Add to beginning of array
    await fs.writeJson(metadataFile, components, { spaces: 2 });

    res.json(componentData);

  } catch (error) {
    console.error('Error generating component:', error);
    res.status(500).json({ 
      error: "Failed to generate component",
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

// Get available frameworks
router.get("/frameworks", (req, res) => {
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
router.get("/themes", (req, res) => {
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
router.get("/templates", (req, res) => {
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
router.get("/components", async (req, res) => {
  try {
    const generatedDir = path.join(__dirname, '../generated');
    const metadataFile = path.join(generatedDir, 'components.json');
    
    // Check if metadata file exists
    if (await fs.pathExists(metadataFile)) {
      const components = await fs.readJson(metadataFile);
      res.json({ components });
    } else {
      // If no metadata file exists, return empty array
      res.json({ components: [] });
    }
  } catch (error) {
    console.error('Error listing components:', error);
    res.status(500).json({ error: "Failed to list components" });
  }
});

// Delete component
router.delete("/components/:fileName", async (req, res) => {
  try {
    const { fileName } = req.params;
    const filePath = path.join(__dirname, '../generated', fileName);
    const metadataFile = path.join(__dirname, '../generated', 'components.json');
    
    if (await fs.pathExists(filePath)) {
      await fs.remove(filePath);
      
      // Also remove from metadata
      if (await fs.pathExists(metadataFile)) {
        const components = await fs.readJson(metadataFile);
        const updatedComponents = components.filter((comp: any) => comp.fileName !== fileName);
        await fs.writeJson(metadataFile, updatedComponents, { spaces: 2 });
      }
      
      res.json({ success: true, message: "Component deleted successfully" });
    } else {
      res.status(404).json({ error: "Component not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete component" });
  }
});

export default router;