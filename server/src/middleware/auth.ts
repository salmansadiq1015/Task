import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

// @desc    Protect routes - check if user is authenticated (JWT or Session)
export const protect = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let user: { id: string; email: string; role: string } | null = null;

  // Try to get token from Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7);
    const secretKey = process.env.SECRET_KEY || "$#234j&h2@|Ie7&";

    try {
      const decoded = jwt.verify(token, secretKey) as {
        id: string;
        email: string;
        role: string;
      };
      user = decoded;
    } catch (error) {
      // Token is invalid or expired, continue to check session
    }
  }

  // Fallback to session if JWT not found or invalid
  if (!user) {
    const sessionUser = (req.session as any)?.user;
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

  (req as AuthRequest).user = user;
  next();
};

// @desc    Restrict to Admin role
export const restrictToAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const user = (req as AuthRequest).user;

  if (!user || user.role !== "Admin") {
    res.status(403).json({
      success: false,
      message: "Access denied. Admin role required.",
    });
    return;
  }

  next();
};
