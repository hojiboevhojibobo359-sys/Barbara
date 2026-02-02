// API-Test Script
const http = require('http');

const testAPI = () => {
  const postData = JSON.stringify({
    type: 'simple'
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/test-telegram',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers:`, res.headers);

    let data = '';
    res.on('data', (chunk) => {
      data += chunk.toString();
    });

    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        console.log('Response:', JSON.stringify(response, null, 2));
      } catch (e) {
        console.log('Raw Response:', data);
      }
    });
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  req.write(postData);
  req.end();
};

console.log('🔍 Teste API-Endpunkt...');
testAPI();