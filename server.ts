import express, { Application, Request, Response } from "express"
import dotenv from "dotenv"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import connectDB from "./config/db"
import authRoutes from "./routes/authRoutes"
import companyRoutes from "./routes/companyRoutes"

dotenv.config()
connectDB()

const app: Application = express()

// THIS IS THE ONLY LINE THAT MATTERS — FIXED CORS FOREVER
app.use(
    cors({
        origin: ["http://localhost:3000", "https://rental-africa.vercel.app"],
        credentials: true,        // ← ALLOWS COOKIES & Authorization headers
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
)

app.use(helmet())
app.use(morgan("dev"))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/companies", companyRoutes)

// Health check
app.get("/api/health", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Server is running",
        timestamp: new Date().toISOString(),
    })
})

// 404
app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    })
})

// Error handler
app.use((err: any, req: Request, res: Response, next: any) => {
    console.error(err.stack)
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Server Error",
    })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
    console.log(`CORS enabled for: http://localhost:3000`)
})