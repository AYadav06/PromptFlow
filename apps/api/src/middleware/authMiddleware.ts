import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "@repo/db";

export interface AuthRequest extends Request {
  user?: any;
}

export async function protect(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  let token: string | undefined;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401).json({ success: false, message: "Not authorized, no token provided" });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET || "promptflow_dev_secret";
    const decoded = jwt.verify(token, secret) as { id: string };
    
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      res.status(401).json({ success: false, message: "Not authorized, user not found" });
      return;
    }
    
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Not authorized, token invalid" });
  }
}
