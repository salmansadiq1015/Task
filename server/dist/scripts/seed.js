"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../config/db");
const Product_1 = __importDefault(require("../models/Product"));
const User_1 = __importDefault(require("../models/User"));
dotenv_1.default.config();
const products = [
    {
        name: "Wireless Headphones",
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
        availability: "In Stock",
    },
    {
        name: "Smart Watch Pro",
        description: "Advanced smartwatch with health tracking, GPS, and water resistance. Stay connected and monitor your fitness goals.",
        price: 349.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
        availability: "In Stock",
    },
    {
        name: "Laptop Stand",
        description: "Ergonomic aluminum laptop stand with adjustable height. Improves posture and workspace organization.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop",
        availability: "In Stock",
    },
    {
        name: "Mechanical Keyboard",
        description: "RGB mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&h=800&fit=crop",
        availability: "Out of Stock",
    },
    {
        name: "USB-C Hub",
        description: "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop's connectivity.",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&h=800&fit=crop",
        availability: "In Stock",
    },
    {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=800&fit=crop",
        availability: "In Stock",
    },
];
const users = [
    {
        email: "admin@example.com",
        password: "admin123",
        role: "Admin",
    },
    {
        email: "customer@example.com",
        password: "customer123",
        role: "Customer",
    },
];
const seedData = async () => {
    try {
        await (0, db_1.connectDB)();
        // Clear existing data
        await Product_1.default.deleteMany({});
        await User_1.default.deleteMany({});
        // Insert products
        const createdProducts = await Product_1.default.insertMany(products);
        console.log(`✅ Created ${createdProducts.length} products`);
        // Hash passwords and insert users
        const hashedUsers = await Promise.all(users.map(async (user) => {
            const hashedPassword = await bcryptjs_1.default.hash(user.password, 10);
            return {
                ...user,
                password: hashedPassword,
            };
        }));
        const createdUsers = await User_1.default.insertMany(hashedUsers);
        console.log(`✅ Created ${createdUsers.length} users`);
        console.log(`   - Admin: admin@example.com / admin123`);
        console.log(`   - Customer: customer@example.com / customer123`);
        console.log("✅ Database seeded successfully!");
        process.exit(0);
    }
    catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
};
seedData();
//# sourceMappingURL=seed.js.map