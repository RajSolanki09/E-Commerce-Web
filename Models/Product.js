const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  
},{strict: false});

const Product = mongoose.model('Product', ProductSchema);
module.exports = Product;