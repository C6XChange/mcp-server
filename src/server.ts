import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import routes from "./routes.js";
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs-extra';
import path from 'path';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Create output directory for generated components
const outputDir = path.join(__dirname, '../generated');
fs.ensureDirSync(outputDir);

app.use("/mcp", routes);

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
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
});