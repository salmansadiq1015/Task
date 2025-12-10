"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.getMe = exports.login = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
// Login user
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
            return;
        }
        // Find user by email
        const user = await User_1.default.findOne({ email: email.toLowerCase() });
        if (!user) {
            res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
            return;
        }
        // Validate password
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
            return;
        }
        // Generate JWT token
        const secretKey = process.env.SECRET_KEY || "$#234j&h2@|Ie7&";
        const token = jsonwebtoken_1.default.sign({
            id: user._id,
            email: user.email,
            role: user.role,
        }, secretKey, {
            expiresIn: "1d",
        });
        // Set session (for backward compatibility)
        req.session.user = {
            id: user._id,
            email: user.email,
            role: user.role,
        };
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: {
                    id: user._id,
                    email: user.email,
                    role: user.role,
                },
                token,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error during login",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.login = login;
//   Get current user
const getMe = async (req, res) => {
    try {
        // Try to get user from request (set by JWT middleware or session)
        const user = req.user;
        if (!user) {
            res.status(401).json({
                success: false,
                message: "Not authenticated",
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching user",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.getMe = getMe;
//  Logout user
const logout = async (req, res) => {
    try {
        const cookieName = "connect.sid";
        req.session.destroy((err) => {
            res.clearCookie(cookieName);
            res.status(200).json({
                success: true,
                message: "Logout successful",
            });
        });
    }
    catch (error) {
        res.clearCookie("connect.sid");
        res.status(200).json({
            success: true,
            message: "Logout successful",
        });
    }
};
exports.logout = logout;
//# sourceMappingURL=authController.js.map