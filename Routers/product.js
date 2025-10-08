const express = require('express');
const { addProduct, getAllProducts, getProductById, updateById, deleteById } = require('../Controllers/Product');
const ProductRouter = express.Router();

ProductRouter.post('/add',addProduct)
ProductRouter.get('/all',getAllProducts)
ProductRouter.get('/:id',getProductById)
ProductRouter.put('/:id',updateById)
ProductRouter.delete('/:id',deleteById)

module.exports = ProductRouter;