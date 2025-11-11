"use client";
import BookingCard from "./booking-card";

const bookingData = [
  {
    image: "/assets/home/car-1.png",
    title: "Party Bus",
    passengers: "25 Passengers",
    price: 1800,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  {
    image: "/assets/home/car-2.png",
    title: "Party Bus",
    passengers: "20 Passengers",
    price: 1440,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  {
    image: "/assets/home/car-3.png",
    title: "Party Bus",
    passengers: "35-40 Passengers",
    price: 2400,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  {
    image: "/assets/home/car-1.png",
    title: "Party Bus",
    passengers: "25 Passengers",
    price: 1800,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  {
    image: "/assets/home/car-2.png",
    title: "Party Bus",
    passengers: "20 Passengers",
    price: 1440,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
  {
    image: "/assets/home/car-3.png",
    title: "Party Bus",
    passengers: "35-40 Passengers",
    price: 2400,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
  },
];

const BookingCardsSection = () => {
  return (
    <section className="py-16 bg-gray-50 font-barlow">
      <div className="container mx-auto px-4 md:px-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bookingData.map((item, index) => (
            <BookingCard
              key={index}
              image={item.image}
              title={item.title}
              passengers={item.passengers}
              price={item.price}
              rating={item.rating}
              reviews={item.reviews}
              features={item.features}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingCardsSection;
