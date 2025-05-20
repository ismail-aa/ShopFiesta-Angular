const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for all routes
app.use(cors());
// Parse JSON bodies
app.use(express.json());

// Sample product data matching your Product class structure
const products = [
  {
    _productID: "TAB001",
    _productTitle: "Tablette SAM 12 Pouce",
    imageUrl: "assets/images/tablet.jpg",
    _productCategory: "Tablette",
    _prouctPrice: "2334 DHS",
    _productQuantity: 15
  },
  {
    _productID: "PHN001",
    _productTitle: "IPHONE 14 PRO",
    imageUrl: "assets/images/iphone.jpg",
    _productCategory: "Iphone",
    _prouctPrice: "13000 DHS",
    _productQuantity: 5
  },
  {
    _productID: "TV001",
    _productTitle: "SMART TV 42 P",
    imageUrl: "assets/images/tv.jpg",
    _productCategory: "TV",
    _prouctPrice: "4000 DHS",
    _productQuantity: 20
  },
  {
    _productID: "LAP001",
    _productTitle: "Laptop Dell XPS",
    imageUrl: "assets/images/laptop.jpg",
    _productCategory: "Laptop",
    _prouctPrice: "9000 DHS",
    _productQuantity: 5
  },
  {
    _productID: "HP001",
    _productTitle: "Wireless Headphones",
    imageUrl: "assets/images/headphones.jpg",
    _productCategory: "Headphones",
    _prouctPrice: "500 DHS",
    _productQuantity: 0
  }
];

// Shopping cart storage
let cart = [];

// Products endpoint
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Add to cart endpoint
app.post('/api/cart', (req, res) => {
  cart = req.body;
  res.status(201).json({ message: 'Cart updated successfully' });
});

// Get cart endpoint
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

// Add this before the error handling middleware in index.js
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'test' && password === 'test') {
    res.json({ 
      success: true,
      message: 'Login successful',
      user: {
        username: 'test',
        firstName: 'Test',
        lastName: 'User'
      }
    });
  } else {
    res.status(401).json({ 
      success: false,
      message: 'Invalid credentials'
    });
  }
});

// Add logout endpoint
app.post('/api/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Endpoints:`);
  console.log(`- GET    /api/products`);
  console.log(`- GET    /api/cart`);
  console.log(`- POST   /api/cart`);
});