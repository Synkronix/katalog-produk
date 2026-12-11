require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Local memory storage
const products = [
  { id: 1, name: 'Laptop Pro', price: 15000000 },
  { id: 2, name: 'Mouse Wireless', price: 250000 },
  { id: 3, name: 'Keyboard Mechanical', price: 850000 },
  { id: 4, name: 'Monitor 4K', price: 4500000 }
];

// Manual CORS Middleware
app.use((req, res, next) => {
  const origin = process.env.CORS_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  next();
});

app.use(express.json());

// Endpoints
app.get('/products', (req, res) => {
  res.json(products);
});

// Example endpoint for 204
app.delete('/products/:id', (req, res) => {
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
