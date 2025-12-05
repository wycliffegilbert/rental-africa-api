// routes/companyRoutes.ts
import express from "express"
import {
    createCompany,
    getCompany,
    updateCompany,
    getAllCompanies,
    deleteCompany,
} from "../controllers/companyController"
import { protect, authorize } from "../middleware/auth"

const router = express.Router()

// Apply authentication to all routes
router.use(protect)

// Create company - no role restriction for onboarding
router.post("/", createCompany)

// Other routes with proper authorization
router.get("/", authorize("Owner", "Manager"), getAllCompanies)
router.get("/:id", getCompany)
router.put("/:id", authorize("Owner", "Manager"), updateCompany)
router.delete("/:id", authorize("Owner"), deleteCompany)

export default router