const Product = require("../Models/Product");

const addProduct = async (req, res) => {
    try {
        let product = await Product.create(req.body);
        res.status(201).json({ message: "Product added successfully", product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

const getAllProducts = async (req, res) => {
    try {
        let products = await Product.find();
        if (!products) {
            return res.status(404).json({ message: "No products found" });
        }
        res.status(200).json({ message: "Products retrieved successfully", products });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        let product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product retrieved successfully", product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

const updateById = async (req, res) => {
    try {
        const { id } = req.params;
        let product = await Product.findByIdAndUpdate(id, req.body, { new: true });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }   
        res.status(200).json({ message: "Product updated successfully", product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

const deleteById = async (req, res) => {
    try {
        const { id } = req.params;
        let product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }   
}

module.exports = { addProduct, getAllProducts, getProductById, updateById ,deleteById};