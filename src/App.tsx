import React, { useState, useEffect } from 'react';
import './App.css';

interface ComponentRequest {
  component: string;
  framework: string;
  theme: string;
  props: Record<string, any>;
  responsive: boolean;
  accessibility: boolean;
}

interface GeneratedComponent {
  success: boolean;
  componentId: string;
  fileName: string;
  code: string;
  framework: string;
  dependencies: string[];
  downloadUrl: string;
  metadata: {
    generatedAt: string;
    componentName: string;
    theme: string;
    styling: string;
    responsive: boolean;
    accessibility: boolean;
  };
}

function App() {
  const [frameworks, setFrameworks] = useState<any[]>([]);
  const [themes, setThemes] = useState<any[]>([]);
  const [templates, setTemplates] = useState<any[]>([]);
  const [generatedComponents, setGeneratedComponents] = useState<GeneratedComponent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [request, setRequest] = useState<ComponentRequest>({
    component: 'Button',
    framework: 'react',
    theme: 'light',
    props: {},
    responsive: true,
    accessibility: true
  });

  // MCP Server URL
  const MCP_SERVER_URL = 'http://localhost:3001';

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [frameworksRes, themesRes, templatesRes, componentsRes] = await Promise.all([
        fetch(`${MCP_SERVER_URL}/mcp/frameworks`).then(res => res.json()),
        fetch(`${MCP_SERVER_URL}/mcp/themes`).then(res => res.json()),
        fetch(`${MCP_SERVER_URL}/mcp/templates`).then(res => res.json()),
        fetch(`${MCP_SERVER_URL}/mcp/components`).then(res => res.json())
      ]);
      
      setFrameworks(frameworksRes.frameworks);
      setThemes(themesRes.themes);
      setTemplates(templatesRes.templates);
      setGeneratedComponents(componentsRes.components || []);
    } catch (err) {
      setError('Failed to load server data. Make sure the MCP server is running on port 3001.');
    }
  };

  const generateComponent = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${MCP_SERVER_URL}/mcp/generateComponent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setGeneratedComponents(prev => [result, ...prev]);
        alert(`Component generated successfully!\nFile: ${result.fileName}\nFramework: ${result.framework}`);
      } else {
        setError(result.error || 'Failed to generate component');
      }
    } catch (err) {
      setError('Failed to generate component. Make sure the MCP server is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 MCP UI Designer</h1>
        <p>Generate UI components across multiple frameworks</p>
        <div className="server-status">
          <span className="status-indicator">🟢</span>
          <span>MCP Server: localhost:3001</span>
        </div>
      </header>

      <main className="App-main">
        {error && (
          <div className="error-banner">
            <strong>Error:</strong> {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <div className="generator-section">
          <h2>🎨 Component Generator</h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="component">Component Name:</label>
              <input
                id="component"
                type="text"
                value={request.component}
                onChange={(e) => setRequest({...request, component: e.target.value})}
                placeholder="e.g., Button, Card, Form"
              />
            </div>

            <div className="form-group">
              <label htmlFor="framework">Framework:</label>
              <select
                id="framework"
                value={request.framework}
                onChange={(e) => setRequest({...request, framework: e.target.value})}
              >
                {frameworks.map(fw => (
                  <option key={fw.name} value={fw.name}>
                    {fw.displayName}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="theme">Theme:</label>
              <select
                id="theme"
                value={request.theme}
                onChange={(e) => setRequest({...request, theme: e.target.value})}
              >
                {themes.map(theme => (
                  <option key={theme.name} value={theme.name}>
                    {theme.displayName}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={request.responsive}
                  onChange={(e) => setRequest({...request, responsive: e.target.checked})}
                />
                Responsive Design
              </label>
            </div>

            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={request.accessibility}
                  onChange={(e) => setRequest({...request, accessibility: e.target.checked})}
                />
                Accessibility Features
              </label>
            </div>
          </div>

          <button 
            className="generate-btn"
            onClick={generateComponent}
            disabled={loading}
          >
            {loading ? '⏳ Generating...' : '🚀 Generate Component'}
          </button>
        </div>

        <div className="templates-section">
          <h2>📋 Quick Templates</h2>
          <div className="templates-grid">
            {templates.map(template => (
              <button
                key={template.name}
                className="template-btn"
                onClick={() => setRequest({...request, component: template.name})}
              >
                <strong>{template.displayName}</strong>
                <small>{template.description}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="components-section">
          <h2>📁 Generated Components</h2>
          {generatedComponents.length === 0 ? (
            <p>No components generated yet. Create your first component above!</p>
          ) : (
            <div className="components-list">
              {generatedComponents.map((comp, index) => (
                <div key={index} className="component-item">
                  <div className="component-header">
                    <h3>{comp.metadata.componentName}</h3>
                    <span className="framework-badge">{comp.framework}</span>
                  </div>
                  <div className="component-details">
                    <p><strong>File:</strong> {comp.fileName}</p>
                    <p><strong>Theme:</strong> {comp.metadata.theme}</p>
                    <p><strong>Dependencies:</strong> {comp.dependencies.join(', ')}</p>
                    <p><strong>Generated:</strong> {new Date(comp.metadata.generatedAt).toLocaleString()}</p>
                  </div>
                  <div className="component-actions">
                    <a 
                      href={`${MCP_SERVER_URL}${comp.downloadUrl}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="download-btn"
                    >
                      📥 Download
                    </a>
                    <button 
                      className="view-code-btn"
                      onClick={() => {
                        const newWindow = window.open();
                        newWindow?.document.write(`<pre><code>${comp.code}</code></pre>`);
                      }}
                    >
                      👁️ View Code
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="App-footer">
        <p>Built with ❤️ using MCP (Model Context Protocol)</p>
        <p>Server running on port 3001 | React app on port 3000</p>
      </footer>
    </div>
  );
}

export default App;
