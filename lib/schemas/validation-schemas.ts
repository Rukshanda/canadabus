import { z } from "zod";

// Step 1: Booking Options Schema
export const bookingStep1Schema = z.object({
  pickupLocation: z
    .string()
    .min(1, "Pickup location is required")
    .min(3, "Pickup location must be at least 3 characters"),
  dropoffLocation: z
    .string()
    .min(1, "Drop-off location is required")
    .min(3, "Drop-off location must be at least 3 characters"),
  date: z.string().min(1, "Date is required"),
  duration: z
    .number()
    .min(1, "Duration must be at least 1 hour")
    .max(10, "Duration cannot exceed 10 hours"),
});

// Step 3: Passenger Details Schema
export const passengerDetailsSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Full name must be at least 2 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Full name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"),
  tripDate: z
    .string()
    .min(1, "Trip date is required")
    .refine(
      (date) => {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today;
      },
      {
        message: "Trip date cannot be in the past",
      }
    ),
  tripTime: z.string().min(1, "Trip time is required"),
  notes: z.string().optional(),
});

// Type exports
export type BookingStep1FormData = z.infer<typeof bookingStep1Schema>;
export type PassengerDetailsFormData = z.infer<typeof passengerDetailsSchema>;

