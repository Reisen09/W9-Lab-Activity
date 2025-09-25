const express = require('express');
const axios = require('axios');
const xml2js = require('xml2js');
const app = express();
const port = 3000;

// Default route
app.get('/', (req, res) => {
  res.send('Hello from microservice_deployed! Use /api/json or /api/xml to access data.');
});

// Route to fetch JSON data from Render
app.get('/api/json', async (req, res) => {
  try {
    const response = await axios.get('https://json-xml-hosting2.onrender.com/jsonData.json');
    res.json(response.data);
  } catch (error) {
    res.status(500).send(`Error fetching JSON data: ${error.message}`);
  }
});

// Route to fetch XML data from Render and convert to JSON
app.get('/api/xml', async (req, res) => {
  try {
    const response = await axios.get('https://json-xml-hosting2.onrender.com/xmlData.xml', {
      headers: { 'Accept': 'application/xml' }
    });
    const xmlData = response.data;
    const parsedData = await xml2js.parseStringPromise(xmlData, { explicitArray: false });
    res.json(parsedData);
  } catch (error) {
    res.status(500).send(`Error processing XML data: ${error.message}`);
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});