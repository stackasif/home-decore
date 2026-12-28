import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[6-9]\d{9}$/.test(val.replace(/\D/g, "")),
      "Enter a valid 10-digit mobile number."
    ),
  subject: z.string().trim().min(3, "Please enter a subject."),
  message: z.string().trim().min(10, "Please share at least 10 characters."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Full name is required."),
    email: z.string().trim().email("Enter a valid email address."),
    phone: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit PIN code."),
  houseNo: z.string().trim().min(1, "House / Flat / Building is required."),
  street: z.string().trim().min(2, "Street / Area is required."),
  locality: z.string().trim().min(2, "Locality / Landmark is required."),
  city: z.string().trim().min(2, "City is required."),
  state: z.string().trim().min(2, "State is required."),
  country: z.string().trim().default("India"),
  label: z.string().trim().default("Home"),
});

export const checkoutContactSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
});

export const productFormSchema = z.object({
  name: z.string().trim().min(3, "Product name is required."),
  sku: z.string().trim().min(3, "SKU is required."),
  categorySlug: z.string().trim().min(1, "Category is required."),
  subcategory: z.string().trim().min(1, "Subcategory is required."),
  price: z.coerce.number().min(100, "Price must be at least ₹100."),
  compareAtPrice: z.coerce.number().min(0).optional(),
  stock: z.coerce.number().min(0, "Stock cannot be negative."),
  material: z.string().trim().min(2, "Material is required."),
  dimensions: z.string().trim().optional(),
  weight: z.string().trim().optional(),
  description: z.string().trim().min(15, "Description should be at least 15 characters."),
  status: z.enum(["published", "draft"]).default("published"),
  isFeatured: z.boolean().optional(),
  isBestseller: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
});

export const couponFormSchema = z.object({
  code: z
    .string()
    .trim()
    .min(3, "Code must be at least 3 characters.")
    .transform((v) => v.toUpperCase()),
  description: z.string().trim().min(5, "Description is required."),
  type: z.enum(["percentage", "fixed", "shipping"]),
  value: z.coerce.number().min(0),
  minOrderAmount: z.coerce.number().min(0),
  maxDiscount: z.coerce.number().min(0).optional(),
  usageLimit: z.coerce.number().min(1).default(100),
  expiryDate: z.string().trim().min(1, "Expiry date is required."),
  isActive: z.boolean().default(true),
});
