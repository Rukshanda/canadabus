import { create } from "zustand";

// Helper to add ordinal to day
// Helper to add ordinal to day
function getOrdinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

// Format today's date
const todayRaw = new Date();
const weekday = todayRaw.toLocaleString("en-US", { weekday: "short" });
const month = todayRaw.toLocaleString("en-US", { month: "short" });
const day = todayRaw.getDate();
const year = todayRaw.getFullYear();

const dayWithOrdinal = `${day}${getOrdinal(day)}`;
const today = `${weekday}, ${month} ${dayWithOrdinal}, ${year}`;

console.log(today); // Tue, Nov 11th, 2025


 

interface Bus {
  id: number;
  image: string;
  title: string;
  passengers: string;
  price: number;
  rating: number;
  reviews: number;
  features: string[];
}

interface BookingState {
  pickupLocation: string;
  dropoffLocation: string;
  duration: string;
  date: string;
  selectedBus: Bus | null;
  setPickupLocation: (location: string) => void;
  setDropoffLocation: (location: string) => void;
  setDuration: (duration: string) => void;
  setDate: (date: string) => void;
  setSelectedBus: (bus: Bus | null) => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  pickupLocation: "",
  dropoffLocation: "",
  duration: "",
  date: today, // default is current formatted date
  selectedBus: null,
  setPickupLocation: (location) => set({ pickupLocation: location }),
  setDropoffLocation: (location) => set({ dropoffLocation: location }),
  setDuration: (duration) => set({ duration }),
  setDate: (date) => set({ date }),
  setSelectedBus: (bus) => set({ selectedBus: bus }),
}));
