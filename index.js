const express = require('express');
const connectDB = require('./config/DB');
const UserRouter = require('./Routers/User');
const ProductRouter = require('./Routers/product');
const CartRouter = require('./Routers/cart');

// Initialize express app first
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// dotenv config
require('dotenv').config();

// Import routes
app.use('/api/users', UserRouter);
app.use('/api/product',ProductRouter) 
app.use('/api/cart',CartRouter)

// Routes
app.use('/api/user',UserRouter)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});