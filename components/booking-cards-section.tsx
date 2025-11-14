"use client";
import { useRouter } from "next/navigation";
import BookingCard from "./booking-card";

const bookingData = [
  { id: 1,
    image: "/assets/home/car-1.png",
    title: "Party Bus",
    passengers: 35,
    price: 600.00,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  { id: 2,
    image: "/assets/home/car-2.png",
    title: "Party Bus",
    passengers: 25,
    price: 450.00,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  { id: 3,
    image: "/assets/home/car-3.png",
    title: "Party Bus",
    passengers: 20,
    price: 360.00,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  { id: 5,
    image: "/assets/home/car-1.png",
    title: "Shuttle Bus",
    passengers: 30,
    price: 288.75,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  }
];

  

const BookingCardsSection = () => {
  const router = useRouter();

  const handleSelectBus = (bus: any) => {
    router.push(`/booking/${bus.id}/booking-form`);
  };

  return (
    <section className="py-16 bg-gray-50 font-barlow">
      <div className="container mx-auto px-4 md:px-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bookingData.map((item) => (
            <BookingCard key={item.id} {...item} onSelect={() => handleSelectBus(item)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingCardsSection;

