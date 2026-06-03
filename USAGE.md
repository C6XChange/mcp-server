# MCP UI Designer Server - Usage Guide

## 🚀 Quick Start

### 1. Start the MCP Server
```bash
# Terminal 1: Start the MCP server
node server.js
```

### 2. Start the React Frontend
```bash
# Terminal 2: Start the React app
npm start
```

### 3. Access the Application
- **React Frontend**: http://localhost:3000
- **MCP Server**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 🎯 API Usage Examples

### Generate a React Button Component
```bash
curl -X POST http://localhost:3001/mcp/generateComponent \
  -H "Content-Type: application/json" \
  -d '{
    "component": "MyButton",
    "framework": "react",
    "theme": "light",
    "props": {
      "variant": "primary",
      "size": "medium"
    },
    "responsive": true,
    "accessibility": true
  }'
```

### Generate a Dark Theme Component
```bash
curl -X POST http://localhost:3001/mcp/generateComponent \
  -H "Content-Type: application/json" \
  -d '{
    "component": "DarkCard",
    "framework": "react",
    "theme": "dark",
    "responsive": true,
    "accessibility": true
  }'
```

### Generate a Colorful Component
```bash
curl -X POST http://localhost:3001/mcp/generateComponent \
  -H "Content-Type: application/json" \
  -d '{
    "component": "ColorfulButton",
    "framework": "react",
    "theme": "colorful",
    "responsive": true,
    "accessibility": true
  }'
```

## 📋 Available Endpoints

### GET /health
Health check endpoint
```bash
curl http://localhost:3001/health
```

### GET /mcp/frameworks
Get available frameworks
```bash
curl http://localhost:3001/mcp/frameworks
```

### GET /mcp/themes
Get available themes
```bash
curl http://localhost:3001/mcp/themes
```

### GET /mcp/templates
Get component templates
```bash
curl http://localhost:3001/mcp/templates
```

### GET /mcp/components
List generated components
```bash
curl http://localhost:3001/mcp/components
```

### DELETE /mcp/components/:fileName
Delete a component
```bash
curl -X DELETE http://localhost:3001/mcp/components/MyButton12345678.tsx
```

## 🎨 Supported Themes

- **light**: Clean and bright design
- **dark**: Modern dark mode design
- **colorful**: Vibrant and colorful design
- **minimal**: Clean and minimal design
- **corporate**: Professional business design
- **creative**: Artistic and creative design

## 🛠️ Supported Frameworks

- **react**: Modern React components with TypeScript
- **vue**: Vue 3 components with Composition API
- **html**: Pure HTML with modern CSS
- **tailwind**: React components with Tailwind CSS
- **material-ui**: Google Material Design components
- **antd**: Enterprise-class UI design language
- **chakra**: Simple, modular and accessible components

## 📱 Component Templates

- **button**: Interactive button component
- **card**: Content container with header and body
- **form**: Input form with validation
- **modal**: Overlay dialog component
- **navbar**: Top navigation component
- **sidebar**: Side navigation component
- **table**: Data table with sorting and filtering
- **dashboard**: Complete dashboard layout
- **landing**: Marketing landing page
- **profile**: User profile page

## 🔧 Configuration

### Environment Variables
```bash
PORT=3001  # MCP Server port
```

### Generated Files
Components are saved to the `generated/` directory with unique filenames.

## 🧪 Testing

Run the test suite:
```bash
node test-server.js
```

## 📁 Project Structure

```
├── server.js              # Main MCP server
├── test-server.js         # Test suite
├── generated/             # Generated components
├── src/
│   ├── App.tsx           # React frontend
│   ├── App.css           # Styling
│   └── server.ts         # TypeScript server (alternative)
├── package.json          # Dependencies
└── README.md             # Documentation
```

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start:server
```

## 🤝 Integration Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function generateComponent() {
  const response = await axios.post('http://localhost:3001/mcp/generateComponent', {
    component: 'MyButton',
    framework: 'react',
    theme: 'light',
    responsive: true,
    accessibility: true
  });
  
  console.log('Generated:', response.data.fileName);
  console.log('Code:', response.data.code);
}
```

### Python
```python
import requests

def generate_component():
    response = requests.post('http://localhost:3001/mcp/generateComponent', json={
        'component': 'MyButton',
        'framework': 'react',
        'theme': 'light',
        'responsive': True,
        'accessibility': True
    })
    
    data = response.json()
    print(f"Generated: {data['fileName']}")
    print(f"Code: {data['code']}")
```

## 🆘 Troubleshooting

### Server Not Starting
- Check if port 3001 is available
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript compilation errors

### Frontend Not Connecting
- Verify MCP server is running on port 3001
- Check browser console for CORS errors
- Ensure both servers are running simultaneously

### Component Generation Fails
- Check server logs for error details
- Verify request payload format
- Ensure generated directory exists and is writable

## 📞 Support

For issues and questions:
1. Check the server logs
2. Run the test suite: `node test-server.js`
3. Verify all dependencies are installed
4. Check port availability

---

**Happy coding! 🎉**
