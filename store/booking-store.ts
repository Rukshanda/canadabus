"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { BusType, BusWithPrice } from "@/lib/schemas/booking-schema";
import { formatTodayDate } from "@/lib/utils/date-utils";

// TYPES
interface FormState {
  pickupLocation: string;
  dropoffLocation: string;
  duration: number;
  date: string;
}

interface BusSelectionState {
  selectedBus: BusWithPrice | null;
}

interface PassengerState {
  fullName: string;
  email: string;
  phone: string;
  tripDate: string;
  tripTime: string;
  notes: string;
}

interface BookingState extends FormState, BusSelectionState, PassengerState {
  setPickupLocation: (location: string) => void;
  setDropoffLocation: (location: string) => void;
  setDuration: (duration: number) => void;
  setDate: (date: string) => void;
  setSelectedBus: (bus: BusType) => void;
  clearSelectedBus: () => void;
  setFullName: (name: string) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setTripDate: (date: string) => void;
  setTripTime: (time: string) => void;
  setNotes: (notes: string) => void;
  clearPassengerDetails: () => void;
  resetForm: () => void;
  resetBooking: () => void;
  paymentConfirmed: boolean;
  setPaymentConfirmed: (confirmed: boolean) => void;
}

// INITIAL STATE
const INITIAL_FORM_STATE: FormState = {
  pickupLocation: "",
  dropoffLocation: "",
  duration: 1,
  date: formatTodayDate(),
};

const INITIAL_BUS_STATE: BusSelectionState = {
  selectedBus: null,
};

const INITIAL_PASSENGER_STATE: PassengerState = {
  fullName: "",
  email: "",
  phone: "",
  tripDate: "",
  tripTime: "",
  notes: "",
};

// STORE WITH LOCALSTORAGE PERSISTENCE
export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      ...INITIAL_FORM_STATE,
      ...INITIAL_BUS_STATE,
      ...INITIAL_PASSENGER_STATE,
      paymentConfirmed: false,
      setPaymentConfirmed: (confirmed) => set({ paymentConfirmed: confirmed }),
      
      setPickupLocation: (location) => set({ pickupLocation: location }),
      setDropoffLocation: (location) => set({ dropoffLocation: location }),
      setDuration: (duration) => set({ duration }),
      setDate: (date) => set({ date }),

      setSelectedBus: (bus) => {
        const basePrice = bus.hourlyRate * get().duration;

        const selectedBus: BusWithPrice = {
          ...bus,
          price: basePrice,
        };

        set({ selectedBus });
      },

      clearSelectedBus: () => set({ selectedBus: null }),

      setFullName: (name) => set({ fullName: name }),
      setEmail: (email) => set({ email }),
      setPhone: (phone) => set({ phone }),
      setTripDate: (date) => set({ tripDate: date }),
      setTripTime: (time) => set({ tripTime: time }),
      setNotes: (notes) => set({ notes }),

      clearPassengerDetails: () => set(INITIAL_PASSENGER_STATE),

      resetForm: () => set(INITIAL_FORM_STATE),
      resetBooking: () =>
        set({
          ...INITIAL_FORM_STATE,
          ...INITIAL_BUS_STATE,
          ...INITIAL_PASSENGER_STATE,
        }),
    }),
    {
      name: "booking-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// INDIVIDUAL SELECTORS FOR BETTER PERFORMANCE
export const usePickupLocation = () => useBookingStore((state) => state.pickupLocation);
export const useSetPickupLocation = () => useBookingStore((state) => state.setPickupLocation);
export const useDropoffLocation = () => useBookingStore((state) => state.dropoffLocation);
export const useSetDropoffLocation = () => useBookingStore((state) => state.setDropoffLocation);
export const useDuration = () => useBookingStore((state) => state.duration);
export const useSetDuration = () => useBookingStore((state) => state.setDuration);
export const useDate = () => useBookingStore((state) => state.date);
export const useSetDate = () => useBookingStore((state) => state.setDate);

export const useSelectedBus = () => useBookingStore((state) => state.selectedBus);
export const useSetSelectedBus = () => useBookingStore((state) => state.setSelectedBus);
export const useClearSelectedBus = () => useBookingStore((state) => state.clearSelectedBus);

export const useFullName = () => useBookingStore((state) => state.fullName);
export const useSetFullName = () => useBookingStore((state) => state.setFullName);
export const useEmail = () => useBookingStore((state) => state.email);
export const useSetEmail = () => useBookingStore((state) => state.setEmail);
export const usePhone = () => useBookingStore((state) => state.phone);
export const useSetPhone = () => useBookingStore((state) => state.setPhone);
export const useTripDate = () => useBookingStore((state) => state.tripDate);
export const useSetTripDate = () => useBookingStore((state) => state.setTripDate);
export const useTripTime = () => useBookingStore((state) => state.tripTime);
export const useSetTripTime = () => useBookingStore((state) => state.setTripTime);
export const useNotes = () => useBookingStore((state) => state.notes);
export const useSetNotes = () => useBookingStore((state) => state.setNotes);

export const useClearPassengerDetails = () => useBookingStore((state) => state.clearPassengerDetails);
export const useResetBooking = () => useBookingStore((state) => state.resetBooking);
export const usePaymentConfirmed = () => useBookingStore((state) => state.paymentConfirmed);
export const useSetPaymentConfirmed = () => useBookingStore((state) => state.setPaymentConfirmed);

// COMPLETE BOOKING SELECTOR (use with caution - only where needed)
export const useCompleteBooking = () => 
  useBookingStore((state) => ({
    pickupLocation: state.pickupLocation,
    dropoffLocation: state.dropoffLocation,
    duration: state.duration,
    date: state.date,
    fullName: state.fullName,
    email: state.email,
    phone: state.phone,
    tripDate: state.tripDate,
    tripTime: state.tripTime,
    notes: state.notes,
    selectedBus: state.selectedBus,
  }));