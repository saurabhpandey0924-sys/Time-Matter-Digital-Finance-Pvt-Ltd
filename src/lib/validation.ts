import { z } from "zod";
import { validateAadhaar, validatePan } from "./finance";

export const indianPhoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number");

export const panSchema = z
  .string()
  .trim()
  .transform((val) => val.toUpperCase())
  .refine((val) => validatePan(val).valid, {
    message: "Invalid PAN format (e.g. ABCDE1234F)",
  });

export const aadhaarSchema = z
  .string()
  .trim()
  .transform((val) => val.replace(/[\s-]/g, ""))
  .refine((val) => validateAadhaar(val).valid, {
    message: "Invalid 12-digit Aadhaar number (UIDAI checksum failed)",
  });

export const loanApplicationSchema = z.object({
  customerName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  customerEmail: z.string().trim().email("Enter a valid email address"),
  customerPhone: indianPhoneSchema,
  age: z.coerce.number().int().min(21, "Minimum applicant age is 21").max(70, "Maximum age is 70"),
  city: z.string().trim().min(2, "Enter your city"),
  employmentType: z.enum(["salaried", "self_employed", "business_owner"]),
  monthlyIncome: z.coerce.number().min(15000, "Minimum monthly income ₹15,000").max(50000000),
  existingEmi: z.coerce.number().min(0, "Cannot be negative").max(10000000),
  panNumber: panSchema,
  aadhaarNumber: aadhaarSchema,
  loanCategory: z.enum(["personal", "business", "home", "mortgage", "car"]),
  requestedAmount: z.coerce.number().min(50000, "Minimum loan ₹50,000").max(100000000),
  tenureMonths: z.coerce.number().int().min(6, "Minimum 6 months").max(360, "Maximum 360 months"),
  consentAccepted: z.literal(true, {
    errorMap: () => ({ message: "Please accept KYC & Privacy consent before submitting" }),
  }),
});

export const joinUsSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  mobile: indianPhoneSchema,
  email: z.string().trim().email("Enter a valid personal email"),
  city: z.string().trim().min(2, "City / residential area is required"),
  qualification: z.string().trim().min(2, "Highest qualification is required"),
  experienceYears: z.coerce.number().min(0, "Cannot be negative").max(45),
  lastOrganization: z.string().trim().min(1, "Enter organization name or 'Fresher'"),
  joiningDate: z.string().trim().min(4, "Select preferred joining date"),
  consentAccepted: z.literal(true, {
    errorMap: () => ({ message: "Please accept document verification consent" }),
  }),
});

export const socialPostSchema = z.object({
  platform: z.enum(["instagram", "facebook"]),
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  caption: z.string().trim().min(10, "Caption must be at least 10 characters"),
  tag: z.string().trim().min(2, "Tag is required"),
  permalink: z.string().trim().url("Enter a valid URL").or(z.literal("")),
});

export const callbackRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  mobile: indianPhoneSchema,
  loanCategory: z.enum(["personal", "business", "home", "mortgage", "car"]),
});
