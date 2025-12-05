import { Request, Response } from "express"
import jwt from "jsonwebtoken"
import User from "../models/User"

const generateToken = (userId: string): string => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET!, {
        expiresIn: "30d",
    })
}

// SIGNUP — PERFECT
export const signup = async (req: Request, res: Response) => {
    try {
        const { email, password, fullName, agreeTerms } = req.body

        if (!email || !password || !fullName || !agreeTerms) {
            return res.status(400).json({
                success: false,
                message: "All fields are required including terms agreement",
            })
        }

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already in use",
            })
        }

        const user = await User.create({
            email,
            password,
            fullName,
            role: "Owner",
        })

        const token = generateToken(user._id.toString())

        // THIS IS WHAT YOUR FRONTEND EXPECTS — DO NOT CHANGE
        res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: {
                user: {
                    id: user._id,
                    email: user.email,
                    fullName: user.fullName,
                    role: user.role,
                },
                token,
            },
        })
    } catch (error: any) {
        console.error("Signup error:", error)
        res.status(500).json({
            success: false,
            message: "Server error during signup",
        })
    }
}

// LOGIN — FINAL FIXED VERSION
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            })
        }

        const user = await User.findOne({ email }).select("+password").populate("companyId")
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            })
        }

        const isMatch = await user.comparePassword(password)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            })
        }

        const token = generateToken(user._id.toString())

        // THIS RESPONSE SHAPE IS WHAT YOUR FRONTEND EXPECTS 100%
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: {
                    id: user._id,
                    email: user.email,
                    fullName: user.fullName,
                    role: user.role,
                    companyId: user.companyId,
                },
                token,
            },
        })
    } catch (error: any) {
        console.error("Login error:", error)
        res.status(500).json({
            success: false,
            message: "Server error during login",
        })
    }
}

// GET ME — PERFECT
export const getMe = async (req: Request, res: Response) => {
    try {
        // req.user comes from your protect middleware
        const user = await User.findById(req.user?.id).populate("companyId")

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        res.status(200).json({
            success: true,
            data: {
                user: {
                    id: user._id,
                    email: user.email,
                    fullName: user.fullName,
                    role: user.role,
                    companyId: user.companyId,
                },
            },
        })
    } catch (error: any) {
        console.error("GetMe error:", error)
        res.status(500).json({
            success: false,
            message: "Error fetching user",
        })
    }
}

export const logout = async (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    })
}