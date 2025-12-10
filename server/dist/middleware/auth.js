"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictToAdmin = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
// @desc    Protect routes - check if user is authenticated (JWT or Session)
const protect = (req, res, next) => {
    let user = null;
    // Try to get token from Authorization header
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        const token = authHeader.substring(7);
        const secretKey = process.env.SECRET_KEY || "$#234j&h2@|Ie7&";
        try {
            const decoded = jsonwebtoken_1.default.verify(token, secretKey);
            user = decoded;
        }
        catch (error) {
            // Token is invalid or expired, continue to check session
        }
    }
    // Fallback to session if JWT not found or invalid
    if (!user) {
        const sessionUser = req.session?.user;
        if (sessionUser) {
            user = sessionUser;
        }
    }
    if (!user) {
        res.status(401).json({
            success: false,
            message: "Not authorized to access this route",
        });
        return;
    }
    req.user = user;
    next();
};
exports.protect = protect;
// @desc    Restrict to Admin role
const restrictToAdmin = (req, res, next) => {
    const user = req.user;
    if (!user || user.role !== "Admin") {
        res.status(403).json({
            success: false,
            message: "Access denied. Admin role required.",
        });
        return;
    }
    next();
};
exports.restrictToAdmin = restrictToAdmin;
//# sourceMappingURL=auth.js.map