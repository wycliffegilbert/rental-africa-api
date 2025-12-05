import { Request, Response } from "express"
import Company from "../models/Company"
import User from "../models/User"

export const createCompany = async (req: Request, res: Response) => {
    try {
        const {
            companyName,
            email,
            phone,
            address,
            registrationNumber,
            taxId,
            subscription,
        } = req.body

        if (!companyName || !email || !phone) {
            return res.status(400).json({
                success: false,
                message: "Please provide company name, email, and phone",
            })
        }

        const company = await Company.create({
            name: companyName,
            email,
            phone,
            address: address || "",
            registrationNumber: registrationNumber || "",
            taxId: taxId || "",
            subscription: subscription || "Free",
        })

        const user = await User.findByIdAndUpdate(
            req.user?.id,
            { companyId: company._id },
            { new: true }
        ).populate("companyId")

        res.status(201).json({
            success: true,
            message: "Company created successfully",
            data: {
                company,
                user,
            },
        })
    } catch (error: any) {
        console.error("Create company error:", error)
        res.status(500).json({
            success: false,
            message: error.message || "Error creating company",
        })
    }
}

export const getCompany = async (req: Request, res: Response) => {
    try {
        const company = await Company.findById(req.params.id)

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            })
        }

        res.status(200).json({
            success: true,
            data: company,
        })
    } catch (error: any) {
        console.error("Get company error:", error)
        res.status(500).json({
            success: false,
            message: error.message || "Error fetching company",
        })
    }
}

export const updateCompany = async (req: Request, res: Response) => {
    try {
        const {
            name,
            email,
            phone,
            address,
            registrationNumber,
            taxId,
            subscription,
        } = req.body

        const company = await Company.findById(req.params.id)

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            })
        }

        if (name) company.name = name
        if (email) company.email = email
        if (phone) company.phone = phone
        if (address !== undefined) company.address = address
        if (registrationNumber !== undefined) company.registrationNumber = registrationNumber
        if (taxId !== undefined) company.taxId = taxId
        if (subscription) company.subscription = subscription

        await company.save()

        res.status(200).json({
            success: true,
            message: "Company updated successfully",
            data: company,
        })
    } catch (error: any) {
        console.error("Update company error:", error)
        res.status(500).json({
            success: false,
            message: error.message || "Error updating company",
        })
    }
}

export const getAllCompanies = async (req: Request, res: Response) => {
    try {
        const companies = await Company.find().sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            count: companies.length,
            data: companies,
        })
    } catch (error: any) {
        console.error("Get companies error:", error)
        res.status(500).json({
            success: false,
            message: error.message || "Error fetching companies",
        })
    }
}

export const deleteCompany = async (req: Request, res: Response) => {
    try {
        const company = await Company.findById(req.params.id)

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            })
        }

        await company.deleteOne()

        res.status(200).json({
            success: true,
            message: "Company deleted successfully",
        })
    } catch (error: any) {
        console.error("Delete company error:", error)
        res.status(500).json({
            success: false,
            message: error.message || "Error deleting company",
        })
    }
}