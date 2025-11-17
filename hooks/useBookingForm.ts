import { useCallback, useMemo } from "react";
import { 
  usePickupLocation,
  useDropoffLocation,
  useDuration,
  useFullName,
  useEmail,
  usePhone,
  useTripDate,
  useTripTime,
  useNotes,
  useSetPickupLocation,
  useSetDropoffLocation,
  useSetDuration,
  useSetFullName,
  useSetEmail,
  useSetPhone,
  useSetTripDate,
  useSetTripTime,
  useSetNotes
} from "@/store/booking-store";
import { BookingFormData, BookingFormSchema, CompleteBookingSchema, CompleteBookingData, PassengerDetailsSchema, PassengerDetails } from "@/lib/schemas/booking-schema";
import type { ZodIssue } from "zod";

interface FormValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

interface PassengerValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  data?: PassengerDetails;
}

interface CompleteFormValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  data?: CompleteBookingData;
}

export function useBookingFormHandler() {
  // Individual state selectors
  const pickupLocation = usePickupLocation();
  const dropoffLocation = useDropoffLocation();
  const duration = useDuration();
  const fullName = useFullName();
  const email = useEmail();
  const phone = usePhone();
  const tripDate = useTripDate();
  const tripTime = useTripTime();
  const notes = useNotes();

  // Individual setter selectors
  const setPickupLocation = useSetPickupLocation();
  const setDropoffLocation = useSetDropoffLocation();
  const setDuration = useSetDuration();
  const setFullName = useSetFullName();
  const setEmail = useSetEmail();
  const setPhone = useSetPhone();
  const setTripDate = useSetTripDate();
  const setTripTime = useSetTripTime();
  const setNotes = useSetNotes();

  const validateForm = useCallback(
    (formData?: BookingFormData): FormValidationResult => {
      const data: BookingFormData = formData || {
        pickupLocation,
        dropoffLocation,
        duration,
      };

      const result = BookingFormSchema.safeParse(data);

      if (!result.success) {
        const errors: Record<string, string> = {};
        result.error.issues.forEach((issue: ZodIssue) => {
          const path = issue.path.join(".");
          errors[path] = issue.message;
        });
        return { isValid: false, errors };
      }

      return { isValid: true, errors: {} };
    },
    [pickupLocation, dropoffLocation, duration]
  );

  const validateCompleteBooking = useCallback(
    (formData?: CompleteBookingData): CompleteFormValidationResult => {
      const data: CompleteBookingData = formData || {
        pickupLocation,
        dropoffLocation,
        duration,
        fullName,
        email,
        phone,
        tripDate,
        tripTime,
        notes,
      };

      const result = CompleteBookingSchema.safeParse(data);

      if (!result.success) {
        const errors: Record<string, string> = {};
        result.error.issues.forEach((issue: ZodIssue) => {
          const path = issue.path.join(".");
          errors[path] = issue.message;
        });
        return { isValid: false, errors };
      }

      return { isValid: true, errors: {}, data: result.data };
    },
    [
      pickupLocation,
      dropoffLocation,
      duration,
      fullName,
      email,
      phone,
      tripDate,
      tripTime,
      notes,
    ]
  );

  const validatePassengerDetails = useCallback((): PassengerValidationResult => {
    const data = {
      fullName,
      email,
      phone,
      tripDate,
      tripTime,
      notes,
    };

    const result = PassengerDetailsSchema.safeParse(data);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue: ZodIssue) => {
        const path = issue.path.join(".");
        errors[path] = issue.message;
      });
      return { isValid: false, errors };
    }

    return { isValid: true, errors: {}, data: result.data };
  }, [fullName, email, phone, tripDate, tripTime, notes]);

  const updateField = useCallback(
    (field: keyof BookingFormData, value: string | number): FormValidationResult => {
      const newFormData: BookingFormData = {
        pickupLocation,
        dropoffLocation,
        duration,
      };

      if (field === "pickupLocation") {
        setPickupLocation(value as string);
        newFormData.pickupLocation = value as string;
      } else if (field === "dropoffLocation") {
        setDropoffLocation(value as string);
        newFormData.dropoffLocation = value as string;
      } else if (field === "duration") {
        setDuration(value as number);
        newFormData.duration = value as number;
      }

      // Validate with the new values immediately
      return validateForm(newFormData);
    },
    [pickupLocation, dropoffLocation, duration, setPickupLocation, setDropoffLocation, setDuration, validateForm]
  );

  const updatePassengerField = useCallback(
    (
      field: keyof PassengerDetails,
      value: string
    ): PassengerValidationResult => {
      if (field === "fullName") setFullName(value);
      else if (field === "email") setEmail(value);
      else if (field === "phone") setPhone(value);
      else if (field === "tripDate") setTripDate(value);
      else if (field === "tripTime") setTripTime(value);
      else if (field === "notes") setNotes(value);

      return validatePassengerDetails();
    },
    [
      setFullName,
      setEmail,
      setPhone,
      setTripDate,
      setTripTime,
      setNotes,
      validatePassengerDetails,
    ]
  );

  return useMemo(
    () => ({
      // State
      pickupLocation,
      dropoffLocation,
      duration,
      fullName,
      email,
      phone,
      tripDate,
      tripTime,
      notes,
      
      // Validation methods
      validateForm,
      updateField,
      validateCompleteBooking,
      validatePassengerDetails,
      updatePassengerField,
      
      // Setters
      setFullName,
      setEmail,
      setPhone,
      setTripDate,
      setTripTime,
      setNotes,
      setPickupLocation,
      setDropoffLocation,
      setDuration,
    }),
    [
      pickupLocation,
      dropoffLocation,
      duration,
      fullName,
      email,
      phone,
      tripDate,
      tripTime,
      notes,
      validateForm,
      updateField,
      validateCompleteBooking,
      validatePassengerDetails,
      updatePassengerField,
      setFullName,
      setEmail,
      setPhone,
      setTripDate,
      setTripTime,
      setNotes,
      setPickupLocation,
      setDropoffLocation,
      setDuration,
    ]
  );
}