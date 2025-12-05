import mongoose, { Schema, Document } from "mongoose"

export interface ICompany extends Document {
    name: string
    email: string
    phone: string
    address: string
    registrationNumber: string
    taxId: string
    subscription: "Free" | "Pro" | "Enterprise"
    createdAt: Date
    updatedAt: Date
}

const CompanySchema = new Schema<ICompany>(
    {
        name: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Company email is required"],
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
        },
        address: {
            type: String,
            default: "",
            trim: true,
        },
        registrationNumber: {
            type: String,
            default: "",
            trim: true,
        },
        taxId: {
            type: String,
            default: "",
            trim: true,
        },
        subscription: {
            type: String,
            enum: ["Free", "Pro", "Enterprise"],
            default: "Free",
        },
    },
    {
        timestamps: true,
    }
)

export default mongoose.model<ICompany>("Company", CompanySchema)