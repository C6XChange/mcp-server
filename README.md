# MCP UI Design Server

A comprehensive Model Context Protocol (MCP) server for generating UI components across multiple frameworks and design systems.

## 🚀 Features

- **Multi-Framework Support**: React, Vue.js, HTML/CSS, Tailwind CSS, Material-UI, Ant Design, Chakra UI
- **Theme System**: Light, Dark, Colorful, Minimal, Corporate, Creative themes
- **Responsive Design**: Mobile-first responsive components
- **Accessibility**: WCAG compliant components with proper ARIA attributes
- **TypeScript Support**: Full TypeScript integration with type definitions
- **Component Library**: Pre-built templates for common UI patterns
- **RESTful API**: Easy integration with any frontend framework

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
# Start the MCP server
npm run server

# Start both server and React app
npm run dev

# Build for production
npm run build
```

## 🎯 API Endpoints

### Generate Component
```http
POST /mcp/generateComponent
Content-Type: application/json

{
  "component": "Button",
  "framework": "react",
  "theme": "light",
  "props": {
    "variant": "primary",
    "size": "medium"
  },
  "styling": "default",
  "responsive": true,
  "accessibility": true
}
```

### Available Frameworks
```http
GET /mcp/frameworks
```

### Available Themes
```http
GET /mcp/themes
```

### Component Templates
```http
GET /mcp/templates
```

### List Generated Components
```http
GET /mcp/components
```

### Delete Component
```http
DELETE /mcp/components/:fileName
```

## 🎨 Supported Frameworks

| Framework | Description | Dependencies |
|-----------|-------------|--------------|
| **React** | Modern React components with TypeScript | `react`, `react-dom` |
| **Vue.js** | Vue 3 components with Composition API | `vue` |
| **HTML/CSS** | Pure HTML with modern CSS | None |
| **Tailwind CSS** | React components with Tailwind CSS | `react`, `react-dom`, `tailwindcss` |
| **Material-UI** | Google Material Design components | `@mui/material`, `@emotion/react`, `@emotion/styled` |
| **Ant Design** | Enterprise-class UI design language | `antd` |
| **Chakra UI** | Simple, modular and accessible components | `@chakra-ui/react`, `@emotion/react`, `@emotion/styled`, `framer-motion` |

## 🎨 Theme System

### Available Themes

- **Light**: Clean and bright design
- **Dark**: Modern dark mode design  
- **Colorful**: Vibrant and colorful design
- **Minimal**: Clean and minimal design
- **Corporate**: Professional business design
- **Creative**: Artistic and creative design

## 📱 Component Templates

- **Button**: Interactive button component
- **Card**: Content container with header and body
- **Form**: Input form with validation
- **Modal**: Overlay dialog component
- **Navbar**: Top navigation component
- **Sidebar**: Side navigation component
- **Table**: Data table with sorting and filtering
- **Dashboard**: Complete dashboard layout
- **Landing**: Marketing landing page
- **Profile**: User profile page

## 🔧 Configuration

### Environment Variables

```bash
PORT=3000                    # Server port
NODE_ENV=development         # Environment
```

### MCP Configuration

The server is configured via `mcp.json`:

```json
{
  "name": "ui-designer",
  "resources": [
    { "name": "componentLibrary", "type": "json" }
  ],
  "capabilities": [
    { "name": "generateComponent" },
    { "name": "applyTheme" },
    { "name": "exportCode" }
  ]
}
```

## 📁 Project Structure

```
src/
├── server.ts              # Main server file
├── routes.ts              # API routes
├── generators/            # Framework-specific generators
│   ├── reactGen.ts       # React component generator
│   ├── vueGen.ts         # Vue component generator
│   ├── htmlGen.ts        # HTML/CSS generator
│   ├── tailwindGen.ts    # Tailwind CSS generator
│   ├── materialUIGen.ts  # Material-UI generator
│   ├── antdGen.ts        # Ant Design generator
│   └── chakraGen.ts      # Chakra UI generator
└── generated/            # Generated components (auto-created)
```

## 🚀 Usage Examples

### Generate a React Button

```bash
curl -X POST http://localhost:3000/mcp/generateComponent \
  -H "Content-Type: application/json" \
  -d '{
    "component": "Button",
    "framework": "react",
    "theme": "light",
    "props": {
      "variant": "primary",
      "size": "medium"
    }
  }'
```

### Generate a Material-UI Card

```bash
curl -X POST http://localhost:3000/mcp/generateComponent \
  -H "Content-Type: application/json" \
  -d '{
    "component": "Card",
    "framework": "material-ui",
    "theme": "dark",
    "props": {
      "elevation": 3,
      "variant": "outlined"
    }
  }'
```

### Generate a Tailwind CSS Form

```bash
curl -X POST http://localhost:3000/mcp/generateComponent \
  -H "Content-Type: application/json" \
  -d '{
    "component": "Form",
    "framework": "tailwind",
    "theme": "colorful",
    "props": {
      "fields": ["name", "email", "message"],
      "validation": true
    }
  }'
```

## 🔍 Health Check

```bash
curl http://localhost:3000/health
```

## 📝 Response Format

```json
{
  "success": true,
  "componentId": "uuid-here",
  "fileName": "Button12345678.tsx",
  "code": "// Generated component code...",
  "framework": "react",
  "dependencies": ["react", "react-dom"],
  "downloadUrl": "/generated/Button12345678.tsx",
  "metadata": {
    "generatedAt": "2024-01-01T00:00:00.000Z",
    "componentName": "Button",
    "theme": "light",
    "styling": "default",
    "responsive": true,
    "accessibility": true
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## �� License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the API examples

---

**Built with ❤️ for the developer community**
