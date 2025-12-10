import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db";
import Product from "../models/Product";
import User from "../models/User";

dotenv.config();

const products = [
  {
    name: "Wireless Headphones",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
    availability: "In Stock" as const,
  },
  {
    name: "Smart Watch Pro",
    description:
      "Advanced smartwatch with health tracking, GPS, and water resistance. Stay connected and monitor your fitness goals.",
    price: 349.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
    availability: "In Stock" as const,
  },
  {
    name: "Laptop Stand",
    description:
      "Ergonomic aluminum laptop stand with adjustable height. Improves posture and workspace organization.",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop",
    availability: "In Stock" as const,
  },
  {
    name: "Mechanical Keyboard",
    description:
      "RGB mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&h=800&fit=crop",
    availability: "Out of Stock" as const,
  },
  {
    name: "USB-C Hub",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop's connectivity.",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&h=800&fit=crop",
    availability: "In Stock" as const,
  },
  {
    name: "Wireless Mouse",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=800&fit=crop",
    availability: "In Stock" as const,
  },
];

const users = [
  {
    email: "admin@example.com",
    password: "admin123",
    role: "Admin" as const,
  },
  {
    email: "customer@example.com",
    password: "customer123",
    role: "Customer" as const,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Created ${createdProducts.length} products`);

    // Hash passwords and insert users
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return {
          ...user,
          password: hashedPassword,
        };
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`✅ Created ${createdUsers.length} users`);
    console.log(`   - Admin: admin@example.com / admin123`);
    console.log(`   - Customer: customer@example.com / customer123`);

    console.log("✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
