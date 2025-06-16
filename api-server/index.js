const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

// Setup
app.use(cors());
app.use(express.json());
const USERS_FILE = path.join(__dirname, 'users.json');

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