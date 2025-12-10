"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const compression_1 = __importDefault(require("compression"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const body_parser_1 = __importDefault(require("body-parser"));
const express_session_1 = __importDefault(require("express-session"));
const connect_mongo_1 = __importDefault(require("connect-mongo"));
const morgan_1 = __importDefault(require("morgan"));
const colors_1 = __importDefault(require("colors"));
const helmet_1 = __importDefault(require("helmet"));
const db_1 = require("./config/db");
const productRoutes_1 = __importDefault(require("./routes/productRoutes"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
// Dotenv Config
dotenv_1.default.config();
// DB Config
(0, db_1.connectDB)();
// Express Config
const app = (0, express_1.default)();
// CORS configuration
const corsOptions = {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    optionsSuccessStatus: 200,
};
// Middleware Config
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)(corsOptions));
app.use((0, compression_1.default)());
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json({ limit: "100mb" }));
app.use(express_1.default.urlencoded({ limit: "100mb", extended: true }));
app.use(body_parser_1.default.json({ limit: "100mb" }));
app.use(body_parser_1.default.urlencoded({ limit: "100mb", extended: true }));
app.use(express_1.default.static("public"));
app.use("/uploads", express_1.default.static("uploads"));
app.use((0, morgan_1.default)("dev"));
// Session store configuration
const sessionStore = process.env.MONGO_URI
    ? connect_mongo_1.default.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions",
    })
    : undefined;
app.use((0, express_session_1.default)({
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
}));
// API Routes
console.log("📋 Registering API Routes...");
app.use("/api/v1/products", productRoutes_1.default);
app.use("/api/v1/auth", authRoutes_1.default);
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
        res.send(`<h1>Welcome to E-Commerce API Server. Running on port ${process.env.PORT || 5000}</h1>`);
    }
    else {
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
    console.log(`🚀 Server is running on port ${colors_1.default.green(port.toString())} in ${colors_1.default.blue(process.env.NODE_ENV || "development")} mode`.bgMagenta
        .white);
});
//# sourceMappingURL=index.js.map