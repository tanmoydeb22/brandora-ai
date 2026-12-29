import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const signUpSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name."),
    email: z.string().email("Enter a valid email address."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Enter the email associated with your account."),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const brandProfileSchema = z.object({
  brandName: z.string().trim().min(2, "Brand name is required."),
  description: z.string().trim().max(1000, "Keep description under 1000 characters."),
  category: z.string().trim().min(2, "Select or enter a business category."),
  website: z
    .string()
    .trim()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), {
      message: "Enter a valid URL starting with http:// or https://",
    }),
  logoUrl: z.string().optional().default(""),
  targetAudience: z.string().trim().min(2, "Describe your target audience."),
  brandTone: z.enum([
    "Professional",
    "Friendly",
    "Luxury",
    "Minimal",
    "Playful",
    "Bold",
    "Emotional",
    "Persuasive",
  ]),
  brandPersonality: z.string().trim().max(300),
  preferredLanguage: z.enum([
    "English",
    "Bangla",
    "Banglish",
    "Bilingual Bangla + English",
  ]),
  preferredPlatforms: z.array(
    z.enum(["Facebook", "Instagram", "TikTok", "General E-commerce", "Multiple Platforms"])
  ),
  brandColors: z.object({
    primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Valid hex color required."),
    secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Valid hex color required."),
    accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Valid hex color required."),
  }),
  businessLocation: z.string().trim().max(120),
  ctaStyle: z.string().trim().max(200),
  additionalInstructions: z.string().trim().max(1000),
});

export const productSchema = z.object({
  productName: z.string().trim().min(2, "Product name is required."),
  category: z.string().trim().min(2, "Product category is required."),
  description: z.string().trim().min(10, "Provide at least a short product description."),
  price: z
    .union([z.coerce.number().nonnegative("Price cannot be negative."), z.literal(""), z.null()])
    .transform((val) => (val === "" ? null : val)),
  currency: z.string().trim().min(1).default("BDT"),
  targetAudience: z.string().trim().max(200),
  keyFeaturesText: z.string().trim().max(1000),
  imageUrl: z.string().optional().default(""),
  productUrl: z
    .string()
    .trim()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), {
      message: "Enter a valid URL starting with http:// or https://",
    }),
  additionalInformation: z.string().trim().max(1000),
});

export type SignInFormValues = z.infer<typeof signInSchema>;
export type SignUpFormValues = z.infer<typeof signUpSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
export type BrandProfileFormValues = z.infer<typeof brandProfileSchema>;
export type ProductFormValues = z.infer<typeof productSchema>;
