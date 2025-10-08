const Cart = require("../Models/Cart");

const addToCart = async (req, res) => {
    const { productId, title, price, qty } = req.body

    const userId = req.user;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
        cart = new Cart({ userId, items: [] });
    }
    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    if (itemIndex > -1) {
        cart.items[itemIndex].qty += qty;
        cart.items[itemIndex].price += price * qty;
    } else {
        cart.items.push({ productId, title, price, qty });
    }
    await cart.save();
    res.status(200).json({ message: "Item added to cart", cart });
}

// get user cart
const userCart = async (req, res) => {
    const userId = req.user;
    let cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }
    res.status(200).json({ message: "User cart", cart });
}

//remove product frm cart

const removeFromCart = async (req, res) => {
    const userId = req.user;
    const productId = req.params.productId;

    let cart = await Cart.findOne({ userId });
    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);
    await cart.save();
    res.status(200).json({ message: "Item removed from cart", cart });
}

//clr cart

const clearCart = async (req, res) => {
    const userId = req.user;
    let cart = await Cart.findOne({ userId });
    if (!cart) {
        cart = new Cart({ items: [] });
    } else {
        cart.items = [];
    }

    await cart.save();
    res.status(200).json({ message: "Cart cleared", cart });

}

//decrese qty
const decreaseQty = async (req, res) => {
    const { productId, qty } = req.body

    const userId = req.user;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
        cart = new Cart({ userId, items: [] });
    }
    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    if (itemIndex > -1) {
        const item = cart.items[itemIndex];
        if (item.qty > qty) {
            const pricePerUnit = item.price / item.qty;
            item.qty -= qty;
            item.price -= pricePerUnit * qty;
        }
        else {
            cart.items.splice(itemIndex, 1);
        }
    } else {
        return res.status(404).json({ message: "Item not found in cart" });
    }
    await cart.save();
    res.status(200).json({ message: "Item quantity decreased", cart });
}
module.exports = { addToCart, userCart, removeFromCart, clearCart, decreaseQty };