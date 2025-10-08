const exress = require('express');
const { isAuthenticated } = require('../middleware/auth');
const { addToCart, userCart, removeFromCart, clearCart, decreaseQty } = require('../Controllers/cart');
const CartRouter = exress.Router();

CartRouter.post('/add', isAuthenticated,addToCart)
CartRouter.get('/user', isAuthenticated,userCart)
CartRouter.delete('/remove/:productId', isAuthenticated,removeFromCart)
CartRouter.delete('/clr', isAuthenticated,clearCart)
CartRouter.post('/--qty', isAuthenticated,decreaseQty)


module.exports = CartRouter;