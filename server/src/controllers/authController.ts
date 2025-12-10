import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

// Login user
export const login = async (req: Request, res: Response): Promise<void> => {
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
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
      return;
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
      return;
    }

    // Generate JWT token
    const secretKey = process.env.SECRET_KEY || "$#234j&h2@|Ie7&";
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      secretKey,
      {
        expiresIn: "1d",
      }
    );

    // Set session (for backward compatibility)
    (req.session as any).user = {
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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error during login",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

//   Get current user
export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    // Try to get user from request (set by JWT middleware or session)
    const user = (req as any).user;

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

//  Logout user

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const cookieName = "connect.sid";

    req.session.destroy((err) => {
      res.clearCookie(cookieName);
      res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    });
  } catch (error) {
    res.clearCookie("connect.sid");
    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  }
};
