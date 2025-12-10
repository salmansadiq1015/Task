import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import session from "express-session";
import MongoStore from "connect-mongo";
import morgan from "morgan";
import colors from "colors";
import helmet from "helmet";
import { connectDB } from "./config/db";
import productRoutes from "./routes/productRoutes";
import authRoutes from "./routes/authRoutes";

// Dotenv Config
dotenv.config();

// DB Config
connectDB();

// Express Config
const app = express();

// CORS configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  optionsSuccessStatus: 200,
};

// Middleware Config
app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));
app.use(bodyParser.json({ limit: "100mb" }));
app.use(bodyParser.urlencoded({ limit: "100mb", extended: true }));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));
app.use(morgan("dev"));

// Session store configuration
const sessionStore = process.env.MONGO_URI
  ? MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions",
    })
  : undefined;

app.use(
  session({
    secret: process.env.SESSION_SECRET || "defaultSecret",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  })
);

// API Routes
console.log("📋 Registering API Routes...");
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/auth", authRoutes);
console.log("✅ Routes registered:");
console.log("   POST /api/v1/auth/login");
console.log("   GET  /api/v1/auth/me");
console.log("   POST /api/v1/auth/logout");
console.log("   GET  /api/v1/products");
console.log("   GET  /api/v1/products/:id");
console.log("   POST /api/v1/products");

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// Rest API Config - Catch all unmatched routes
app.use((req, res) => {
  if (!req.originalUrl.startsWith("/api")) {
    res.send(
      `<h1>Welcome to E-Commerce API Server. Running on port ${
        process.env.PORT || 5000
      }</h1>`
    );
  } else {
    res.status(404).json({
      success: false,
      message: "API endpoint not found",
      path: req.originalUrl,
    });
  }
});

// PORT
const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(
    `🚀 Server is running on port ${colors.green(
      port.toString()
    )} in ${colors.blue(process.env.NODE_ENV || "development")} mode`.bgMagenta
      .white
  );
});
