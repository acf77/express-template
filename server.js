const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// GET route - returns hello world
app.get('/', (req, res) => {
  res.json({ message: 'Hello World!' });
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World from API!' });
});

// POST route - returns name from request body
app.post('/api/name', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  res.json({
    message: `Hello, ${name}!`,
    name: name
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 GET  / - Hello World`);
  console.log(`📍 GET  /api/hello - Hello World from API`);
  console.log(`📍 POST /api/name - Returns your name`);
  console.log(`📍 GET  /health - Health check`);
});
