import { create } from "zustand";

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

// Bus rates based on type & passengers
export const busRates = [
  { title: "Party Bus", passengers: 35, hourlyRate: 600 },
  { title: "Party Bus", passengers: 25, hourlyRate: 450 },
  { title: "Party Bus", passengers: 20, hourlyRate: 360 },
  { title: "Shuttle Bus", passengers: 30, hourlyRate: 288.75 },
];

export interface Bus {
  id: number;
  image: string;
  title: string;
  passengers: number; // should be a number, not string
  price: number;
  rating: number;
  reviews: number;
  features: string[];
}


interface BookingState {
  pickupLocation: string;
  dropoffLocation: string;
  duration: number; // in hours
  date: string;
  selectedBus: Bus | null;
  setPickupLocation: (location: string) => void;
  setDropoffLocation: (location: string) => void;
  setDuration: (duration: number) => void;
  setDate: (date: string) => void;
  setSelectedBus: (bus: Omit<Bus, "price">) => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  pickupLocation: "",
  dropoffLocation: "",
  duration: 1, // default 1 hour
  date: today, // default is current formatted date
  selectedBus: null,

  setPickupLocation: (location) => set({ pickupLocation: location }),
  setDropoffLocation: (location) => set({ dropoffLocation: location }),
  setDuration: (duration) => set({ duration }),
  setDate: (date) => set({ date }),

  setSelectedBus: (bus) => {
    const { duration } = get();

    // Find the correct bus rate based on title and passengers
    const rateEntry = busRates.find(
      (r) => r.title === bus.title && r.passengers === bus.passengers
    );

    const price = (rateEntry?.hourlyRate || 0) * duration;

    set({
      selectedBus: {
        ...bus,
        price,
      },
    });
  },
}));
