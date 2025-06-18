const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

// Setup
app.use(cors());
app.use(express.json({ limit: '10mb' }));  // Increase from default ~100kb to 10MB
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
const USERS_FILE = path.join(__dirname, 'users.json');
const PRODUCTS_FILE = path.join(__dirname, 'products.json');

// Initialize with default products
let products = [];
if (fs.existsSync(PRODUCTS_FILE)) {
  products = JSON.parse(fs.readFileSync(PRODUCTS_FILE));
} else {
  products = [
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
      imageUrl: "assets/images/headphone.jpg",
      _productCategory: "Headphones",
      _prouctPrice: "500 DHS",
      _productQuantity: 0
    }
  ];
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
}

// Initialize with default users
let users = [];
if (fs.existsSync(USERS_FILE)) {
  users = JSON.parse(fs.readFileSync(USERS_FILE));
} else {
  users = [
    {
      userId: 'user-1',
      firstName: 'Super',
      lastName: 'Admin',
      birthDate: { day: 1, month: 1, year: 2000 },
      username: 'admin',
      password: 'admin',
      role: 'admin',
      address: 'larache,maroc'
    },
    {
      userId: 'user-2',
      firstName: 'Gerant',
      lastName: 'Store',
      birthDate: { day: 2, month: 2, year: 2005 },
      username: 'gerant',
      password: 'gerant',
      role: 'gerant',
      address: 'rabat,maroc'
    },
    {
      userId: 'user-3',
      firstName: 'Client',
      lastName: 'Test',
      birthDate: { day: 3, month: 3, year: 1990 },
      username: 'client',
      password: 'client',
      role: 'client',
      address: 'casablanca,maroc'
    }
  ];
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Get all users (admin only)
app.get('/api/users', (req, res) => {
  const includePassword = req.query.includePassword === 'true';
  
  res.json(users.map(user => {
    if (includePassword) {
      return user; // Return full user data including password
    }
    const { password, ...userData } = user;
    return userData;
  }));
});

// Add this to your index.js
app.post('/api/admin/users', (req, res) => {
  const { firstName, lastName, birthDate, username, password, role, address } = req.body;

  if (users.some(u => u.username === username)) {
    return res.status(400).json({ error: 'Username already exists' });
  }

  const newUser = {
    userId: `user-${Date.now()}`,
    firstName,
    lastName,
    birthDate,
    username,
    password,
    role: role || 'client', // Use the provided role
    address: address || ''
  };

  users.push(newUser);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  const { password: _, ...userData } = newUser;
  res.status(201).json({ 
    success: true,
    user: userData
  });
});

// Update user
app.put('/api/users/:id', (req, res) => {
  const userId = req.params.id;
  const updates = req.body;
  
  // Get the requesting user
  const requestingUser = users.find(u => u.username === req.headers['x-username']);
  
  const userIndex = users.findIndex(u => u.userId === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Only allow changing role to admin if requesting user is admin
  if (updates.role === 'admin' && (!requestingUser || requestingUser.role !== 'admin')) {
    return res.status(403).json({ error: 'Only admins can create other admins' });
  }

  users[userIndex] = { ...users[userIndex], ...updates };
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  
  const { password, ...updatedUser } = users[userIndex];
  res.json(updatedUser);
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
  const userId = req.params.id;
  
  const userIndex = users.findIndex(u => u.userId === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Don't allow deleting yourself
  if (users[userIndex].username === req.headers['x-username']) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  users.splice(userIndex, 1);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({ success: true });
});

// Auth Endpoints
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    const { password, ...userData } = user;
    res.json({ 
      success: true,
      user: userData
    });
  } else {
    res.status(401).json({ 
      success: false,
      message: 'Invalid credentials'
    });
  }
});

app.post('/api/register', (req, res) => {
  const { firstName, lastName, birthDate, username, password, address } = req.body;

  if (users.some(u => u.username === username)) {
    return res.status(400).json({ error: 'Username already exists' });
  }

  const newUser = {
    userId: `user-${Date.now()}`,
    firstName,
    lastName,
    birthDate,
    username,
    password,
    role: 'client',
    address: address || ''
  };

  users.push(newUser);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  const { password: _, ...userData } = newUser;
  res.status(201).json({ 
    success: true,
    user: userData
  });
});

// Shopping cart storage
let cart = {};

// Products endpoint
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/low-stock', (req, res) => {
  const threshold = parseInt(req.query.threshold) || 5;
  const lowStockProducts = products.filter(p => p._productQuantity <= threshold);
  res.json(lowStockProducts);
});

// endpoint for image upload
app.post('/api/upload-image', express.json({ limit: '10mb' }), express.json(), (req, res) => {
  const { imageData } = req.body;
  
  if (!imageData) {
    return res.status(400).json({ error: 'No image data provided' });
  }

  // Simple validation - check if it looks like a base64 image
  if (!imageData.startsWith('data:image/')) {
    return res.status(400).json({ error: 'Invalid image format' });
  }

  res.json({ 
    success: true,
    imageUrl: imageData // We'll store the Base64 data directly
  });
});

app.post('/api/products',express.json({ limit: '10mb' }), (req, res) => {
  const newProduct = req.body;
  
  // Set default image if none provided
  if (!newProduct.imageUrl) {
    newProduct.imageUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='; // 1x1 transparent pixel
  }

  // Validate required fields
  if (!newProduct._productID || !newProduct._productTitle || !newProduct._productCategory || 
      !newProduct._prouctPrice || newProduct._productQuantity === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // Check if product ID already exists
  if (products.some(p => p._productID === newProduct._productID)) {
    return res.status(400).json({ error: 'Product ID already exists' });
  }
  
  products.push(newProduct);
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
  res.status(201).json(newProduct);
});

app.put('/api/products/:id',express.json({ limit: '10mb' }), (req, res) => {
  const productId = req.params.id;
  const updates = req.body;
  
  const productIndex = products.findIndex(p => p._productID === productId);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  // Don't allow changing product ID
  if (updates._productID && updates._productID !== productId) {
    return res.status(400).json({ error: 'Cannot change product ID' });
  }
  
  products[productIndex] = { ...products[productIndex], ...updates };
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
  res.json(products[productIndex]);
});

app.delete('/api/products/:id', (req, res) => {
  const productId = req.params.id;
  
  const productIndex = products.findIndex(p => p._productID === productId);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  products.splice(productIndex, 1);
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
  res.json({ success: true });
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

// Get user's cart
app.get('/api/cart/:userId', (req, res) => {
  const userCart = cart[req.params.userId] || [];
  res.json(userCart);
});

// Update user's cart
app.post('/api/cart/:userId', (req, res) => {
  const userId = req.params.userId;
  cart[userId] = req.body;
  res.status(201).json({ message: 'Cart updated successfully' });
});

// Clear user's cart
app.delete('/api/cart/:userId', (req, res) => {
  const userId = req.params.userId;
  delete cart[userId];
  res.json({ success: true });
});

// Checkout endpoint
app.post('/api/checkout/:userId', (req, res) => {
  const userId = req.params.userId;
  const userCart = cart[userId] || [];
  
  try {
    userCart.forEach(cartItem => {
      const product = products.find(p => p._productID === cartItem.itemProduct._productID); // Changed from productID
      if (!product) throw new Error(`Product ${cartItem.itemProduct._productID} not found`);
      if (product._productQuantity < cartItem.quantity) {
        throw new Error(`Not enough stock for ${product._productTitle}`);
      }
      product._productQuantity -= cartItem.quantity;
    });
    
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    delete cart[userId];
    
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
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