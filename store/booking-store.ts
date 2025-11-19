"use client";

import { create } from "zustand";
import { BusType, BusWithPrice } from "@/lib/schemas/booking-schema";
import { formatTodayDate } from "@/lib/utils/date-utils";
import { calculatePrice } from "@/lib/utils/price-calculator";

// ----------------------
// Step Interfaces
// ----------------------
interface Step1State {
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  duration: number;
  setPickupLocation: (location: string) => void;
  setDropoffLocation: (location: string) => void;
  setDate: (date: string) => void;
  setDuration: (duration: number) => void;
  resetStep1: () => void;
}

interface Step2State {
  selectedBus: BusWithPrice | null;
  setSelectedBus: (bus: BusType, duration: number) => void;
  clearSelectedBus: () => void;
  resetStep2: () => void;
}

interface Step3State {
  fullName: string;
  email: string;
  phone: string;
  tripDate: string;
  tripTime: string;
  notes: string;
  setFullName: (name: string) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setTripDate: (date: string) => void;
  setTripTime: (time: string) => void;
  setNotes: (notes: string) => void;
  clearPassengerDetails: () => void;
  resetStep3: () => void;
}

interface PaymentState {
  paymentConfirmed: boolean;
  setPaymentConfirmed: (confirmed: boolean) => void;
  resetPayment: () => void;
}

interface BookingStore extends Step1State, Step2State, Step3State, PaymentState {
  reset: () => void;
}

// ----------------------
// Store Creation
// ----------------------
export const useBookingStore = create<BookingStore>((set) => ({
  // Step 1
  pickupLocation: "",
  dropoffLocation: "",
  date: formatTodayDate(),
  duration: 1,
  setPickupLocation: (pickupLocation) => set({ pickupLocation }),
  setDropoffLocation: (dropoffLocation) => set({ dropoffLocation }),
  setDate: (date) => set({ date }),
  setDuration: (duration) => set({ duration }),
  resetStep1: () => set({ pickupLocation: "", dropoffLocation: "", date: formatTodayDate(), duration: 1 }),

  // Step 2
  selectedBus: null,
  setSelectedBus: (bus, duration) =>
    set({
      selectedBus: {
        ...bus,
        pricing: calculatePrice(bus.hourlyRate, duration),
      },
    }),
  clearSelectedBus: () => set({ selectedBus: null }),
  resetStep2: () => set({ selectedBus: null }),

  // Step 3
  fullName: "",
  email: "",
  phone: "",
  tripDate: "",
  tripTime: "",
  notes: "",
  setFullName: (fullName) => set({ fullName }),
  setEmail: (email) => set({ email }),
  setPhone: (phone) => set({ phone }),
  setTripDate: (tripDate) => set({ tripDate }),
  setTripTime: (tripTime) => set({ tripTime }),
  setNotes: (notes) => set({ notes }),
  clearPassengerDetails: () => set({ fullName: "", email: "", phone: "", tripDate: "", tripTime: "", notes: "" }),
  resetStep3: () => set({ fullName: "", email: "", phone: "", tripDate: "", tripTime: "", notes: "" }),

  // Payment
  paymentConfirmed: false,
  setPaymentConfirmed: (paymentConfirmed) => set({ paymentConfirmed }),
  resetPayment: () => set({ paymentConfirmed: false }),

  // Full booking reset
  reset: () =>
    set({
      pickupLocation: "",
      dropoffLocation: "",
      date: formatTodayDate(),
      duration: 1,
      selectedBus: null,
      fullName: "",
      email: "",
      phone: "",
      tripDate: "",
      tripTime: "",
      notes: "",
      paymentConfirmed: false,
    }),
}));

// ----------------------
// Slice Selectors (with shallow comparison)
// ----------------------
export const useBookingStep1 = () => {
  const pickupLocation = useBookingStore((s) => s.pickupLocation);
  const dropoffLocation = useBookingStore((s) => s.dropoffLocation);
  const date = useBookingStore((s) => s.date);
  const duration = useBookingStore((s) => s.duration);
  const setPickupLocation = useBookingStore((s) => s.setPickupLocation);
  const setDropoffLocation = useBookingStore((s) => s.setDropoffLocation);
  const setDate = useBookingStore((s) => s.setDate);
  const setDuration = useBookingStore((s) => s.setDuration);
  const resetStep1 = useBookingStore((s) => s.resetStep1);

  return {
    pickupLocation,
    dropoffLocation,
    date,
    duration,
    setPickupLocation,
    setDropoffLocation,
    setDate,
    setDuration,
    resetStep1,
  };
};

export const useBookingStep2 = () => {
  const selectedBus = useBookingStore((s) => s.selectedBus);
  const setSelectedBus = useBookingStore((s) => s.setSelectedBus);
  const clearSelectedBus = useBookingStore((s) => s.clearSelectedBus);
  const resetStep2 = useBookingStore((s) => s.resetStep2);

  return {
    selectedBus,
    setSelectedBus,
    clearSelectedBus,
    resetStep2,
  };
};

export const useBookingStep3 = () => {
  const fullName = useBookingStore((s) => s.fullName);
  const email = useBookingStore((s) => s.email);
  const phone = useBookingStore((s) => s.phone);
  const tripDate = useBookingStore((s) => s.tripDate);
  const tripTime = useBookingStore((s) => s.tripTime);
  const notes = useBookingStore((s) => s.notes);
  const setFullName = useBookingStore((s) => s.setFullName);
  const setEmail = useBookingStore((s) => s.setEmail);
  const setPhone = useBookingStore((s) => s.setPhone);
  const setTripDate = useBookingStore((s) => s.setTripDate);
  const setTripTime = useBookingStore((s) => s.setTripTime);
  const setNotes = useBookingStore((s) => s.setNotes);
  const clearPassengerDetails = useBookingStore((s) => s.clearPassengerDetails);
  const resetStep3 = useBookingStore((s) => s.resetStep3);

  return {
    fullName,
    email,
    phone,
    tripDate,
    tripTime,
    notes,
    setFullName,
    setEmail,
    setPhone,
    setTripDate,
    setTripTime,
    setNotes,
    clearPassengerDetails,
    resetStep3,
  };
};

export const useBookingPayment = () => {
  const paymentConfirmed = useBookingStore((s) => s.paymentConfirmed);
  const setPaymentConfirmed = useBookingStore((s) => s.setPaymentConfirmed);
  const resetPayment = useBookingStore((s) => s.resetPayment);

  return {
    paymentConfirmed,
    setPaymentConfirmed,
    resetPayment,
  };
};

export const useResetBooking = () => useBookingStore((s) => s.reset);