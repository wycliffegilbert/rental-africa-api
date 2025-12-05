// middleware/protect.ts or wherever it is
import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from "express"
import User from "../models/User"

export const protect = async (req: any, res: Response, next: NextFunction) => {
    let token

    // FIRST: Try Authorization header
    if (req.headers.authorization?.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1]
    }
    // SECOND: Try cookie (THIS IS THE MISSING PART)
    else if (req.cookies?.token) {
        token = req.cookies.token
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no token",
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string }
        req.user = await User.findById(decoded.id)
        next()
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Token invalid or expired",
        })
    }
}