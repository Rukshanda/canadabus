import { z } from "zod";

// Zod validation schemas for booking form
export const BookingLocationSchema = z
  .string()
  .min(1, "Location is required")
  .min(5, "Please enter a valid location");

export const BookingDurationSchema = z
  .number()
  .min(1, "Duration must be at least 1 hour")
  .max(24, "Duration cannot exceed 24 hours");

export const BookingFormSchema = z.object({
  pickupLocation: BookingLocationSchema,
  dropoffLocation: BookingLocationSchema.refine(
    (val) => val.length > 0,
    "Drop-off location is required"
  ),
  duration: BookingDurationSchema,
});

export type BookingFormData = z.infer<typeof BookingFormSchema>;

export const BusSchema = z.object({
  id: z.number(),
  image: z.string(),
  title: z.string(),
  passengers: z.number(),
  rating: z.number(),
  reviews: z.number(),
  features: z.array(z.string()),
  hourlyRate: z.number(),
});

export type BusType = z.infer<typeof BusSchema>;

export const BusWithPriceSchema = BusSchema.extend({
  price: z.number(),
});

export type BusWithPrice = z.infer<typeof BusWithPriceSchema>;

export const PassengerDetailsSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Full name must be at least 2 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .refine(
      (val) => /^\+?[1-9]\d{1,14}$/.test(val.replace(/\D/g, "")),
      "Please enter a valid phone number"
    ),
  tripDate: z
    .string()
    .min(1, "Trip date is required"),
  tripTime: z
    .string()
    .min(1, "Trip time is required"),
  notes: z
    .string()
    .optional(),
});

export type PassengerDetails = z.infer<typeof PassengerDetailsSchema>;

export const CompleteBookingSchema = BookingFormSchema.merge(PassengerDetailsSchema);

export type CompleteBookingData = z.infer<typeof CompleteBookingSchema>;
