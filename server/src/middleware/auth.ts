import { Request, Response, NextFunction } from "express";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

// @desc    Protect routes - check if user is authenticated
export const protect = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const sessionUser = (req.session as any)?.user;

  if (!sessionUser) {
    res.status(401).json({
      success: false,
      message: "Not authorized to access this route",
    });
    return;
  }

  (req as AuthRequest).user = sessionUser;
  next();
};

// @desc    Restrict to Admin role
export const restrictToAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const sessionUser = (req.session as any)?.user;

  if (!sessionUser || sessionUser.role !== "Admin") {
    res.status(403).json({
      success: false,
      message: "Access denied. Admin role required.",
    });
    return;
  }

  (req as AuthRequest).user = sessionUser;
  next();
};
