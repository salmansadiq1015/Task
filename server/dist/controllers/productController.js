"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProduct = exports.getProduct = exports.getProducts = void 0;
const Product_1 = __importDefault(require("../models/Product"));
// Get all products
const getProducts = async (req, res) => {
    try {
        const products = await Product_1.default.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: products.length,
            data: products,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching products",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.getProducts = getProducts;
//Get single product
const getProduct = async (req, res) => {
    try {
        const product = await Product_1.default.findById(req.params.id);
        if (!product) {
            res.status(404).json({
                success: false,
                message: "Product not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: product,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching product",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.getProduct = getProduct;
//Create new product
const createProduct = async (req, res) => {
    try {
        const { name, description, price, image, availability } = req.body;
        // Validation
        if (!name || !description || !price || !image) {
            res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            });
            return;
        }
        const product = await Product_1.default.create({
            name,
            description,
            price,
            image,
            availability: availability || "In Stock",
        });
        res.status(201).json({
            success: true,
            data: product,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating product",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.createProduct = createProduct;
//# sourceMappingURL=productController.js.map