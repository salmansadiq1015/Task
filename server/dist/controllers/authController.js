"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.getMe = exports.login = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = __importDefault(require("../models/User"));
// @desc    Login user
// @route   POST /api/login
// @access  Public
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
        // Set session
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
// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    try {
        const sessionUser = req.session?.user;
        if (!sessionUser) {
            res.status(401).json({
                success: false,
                message: "Not authenticated",
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: sessionUser,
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
// @desc    Logout user
// @route   POST /api/logout
// @access  Private
const logout = async (req, res) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                res.status(500).json({
                    success: false,
                    message: "Error during logout",
                });
                return;
            }
            res.status(200).json({
                success: true,
                message: "Logout successful",
            });
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error during logout",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
exports.logout = logout;
//# sourceMappingURL=authController.js.map