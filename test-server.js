const axios = require('axios');

async function testMCPServer() {
  const baseURL = 'http://localhost:3001';
  
  try {
    console.log('🧪 Testing MCP UI Designer Server...\n');
    
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await axios.get(`${baseURL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);
    
    // Test frameworks endpoint
    console.log('\n2. Testing frameworks endpoint...');
    const frameworksResponse = await axios.get(`${baseURL}/mcp/frameworks`);
    console.log('✅ Frameworks endpoint passed:', frameworksResponse.data.frameworks.length, 'frameworks available');
    
    // Test themes endpoint
    console.log('\n3. Testing themes endpoint...');
    const themesResponse = await axios.get(`${baseURL}/mcp/themes`);
    console.log('✅ Themes endpoint passed:', themesResponse.data.themes.length, 'themes available');
    
    // Test templates endpoint
    console.log('\n4. Testing templates endpoint...');
    const templatesResponse = await axios.get(`${baseURL}/mcp/templates`);
    console.log('✅ Templates endpoint passed:', templatesResponse.data.templates.length, 'templates available');
    
    // Test component generation
    console.log('\n5. Testing component generation...');
    const componentResponse = await axios.post(`${baseURL}/mcp/generateComponent`, {
      component: 'TestButton',
      framework: 'react',
      theme: 'light',
      props: {
        variant: 'primary',
        size: 'medium'
      },
      responsive: true,
      accessibility: true
    });
    
    console.log('✅ Component generation passed:');
    console.log('   - Component ID:', componentResponse.data.componentId);
    console.log('   - File name:', componentResponse.data.fileName);
    console.log('   - Framework:', componentResponse.data.framework);
    console.log('   - Dependencies:', componentResponse.data.dependencies);
    console.log('   - Download URL:', componentResponse.data.downloadUrl);
    
    // Test components list
    console.log('\n6. Testing components list...');
    const componentsResponse = await axios.get(`${baseURL}/mcp/components`);
    console.log('✅ Components list passed:', componentsResponse.data.components.length, 'components found');
    
    console.log('\n🎉 All tests passed! MCP UI Designer Server is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testMCPServer();
}

module.exports = testMCPServer;
