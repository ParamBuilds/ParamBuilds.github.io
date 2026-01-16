import { z } from "zod";

// Aadhaar validation: 12 digits, no spaces
export const aadhaarSchema = z
  .string()
  .regex(/^\d{12}$/, "Aadhaar number must be exactly 12 digits")
  .optional()
  .or(z.literal(""));

// Pincode validation: 6 digits
export const pincodeSchema = z
  .string()
  .regex(/^\d{6}$/, "Pincode must be exactly 6 digits")
  .optional()
  .or(z.literal(""));

// IFSC validation: 4 letters, 0, 6 alphanumeric
export const ifscSchema = z
  .string()
  .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code format")
  .optional()
  .or(z.literal(""));

// Email validation
export const emailSchema = z
  .string()
  .email("Please enter a valid email address")
  .optional()
  .or(z.literal(""));

// Personal Details Schema
export const personalDetailsSchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(100, "Name too long"),
  photoUrl: z.string().optional(),
  aadhaarNumber: aadhaarSchema,
  aadhaarPhotoUrl: z.string().optional(),
  email: emailSchema,
  maritalStatus: z.enum(["married", "unmarried"]),
  numberOfChildren: z.number().min(0).max(20).optional(),
});

// Address Schema
export const addressSchema = z.object({
  permHouseNo: z.string().optional(),
  permStreet: z.string().optional(),
  permCity: z.string().optional(),
  permDistrict: z.string().optional(),
  permState: z.string().optional(),
  permPincode: pincodeSchema,
  sameAsPermanent: z.boolean().default(false),
  presentHouseNo: z.string().optional(),
  presentStreet: z.string().optional(),
  presentCity: z.string().optional(),
  presentDistrict: z.string().optional(),
  presentState: z.string().optional(),
  presentPincode: pincodeSchema,
  locationLink: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

// Bank & Vehicle Schema
export const bankVehicleSchema = z.object({
  bankName: z.string().optional(),
  branchName: z.string().optional(),
  ifscCode: ifscSchema,
  accountNumber: z.string().optional(),
  accountHolderName: z.string().optional(),
  ownsVehicle: z.boolean().default(false),
  numberOfVehicles: z.number().min(0).max(50).optional(),
  vehicleTypes: z.array(z.enum(["two_wheeler", "four_wheeler", "commercial", "tractor", "other"])).optional(),
  vehicleRegistrationNumbers: z.array(z.string()).optional(),
});

// Education Schema
export const educationSchema = z.object({
  educationQualification: z.enum([
    "below_10th",
    "10th",
    "12th",
    "diploma",
    "graduate",
    "post_graduate",
    "other",
  ]).optional(),
  yearsOfExperience: z.number().min(0).max(60).optional(),
  fieldOccupation: z.string().optional(),
  organizationName: z.string().optional(),
  confirmed: z.boolean().refine((val) => val === true, {
    message: "You must confirm the information is correct",
  }),
});

// Complete form schema
export const registrationSchema = personalDetailsSchema
  .merge(addressSchema)
  .merge(bankVehicleSchema)
  .merge(educationSchema);

export type RegistrationFormData = z.infer<typeof registrationSchema>;
