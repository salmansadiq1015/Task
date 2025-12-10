"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictToAdmin = exports.protect = void 0;
// @desc    Protect routes - check if user is authenticated
const protect = (req, res, next) => {
    const sessionUser = req.session?.user;
    if (!sessionUser) {
        res.status(401).json({
            success: false,
            message: "Not authorized to access this route",
        });
        return;
    }
    req.user = sessionUser;
    next();
};
exports.protect = protect;
// @desc    Restrict to Admin role
const restrictToAdmin = (req, res, next) => {
    const sessionUser = req.session?.user;
    if (!sessionUser || sessionUser.role !== "Admin") {
        res.status(403).json({
            success: false,
            message: "Access denied. Admin role required.",
        });
        return;
    }
    req.user = sessionUser;
    next();
};
exports.restrictToAdmin = restrictToAdmin;
//# sourceMappingURL=auth.js.map