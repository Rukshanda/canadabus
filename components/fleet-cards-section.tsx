import React from "react";
import VehicalCard from "./vehical-card";

const FleetCardsSection = () => {
  // Sample data for 9 vehicles
  const vehicles = [
    { src: "/assets/home/car-1.png", title: "Vehicle 1", subtitle: "Description 1" },
    { src: "/assets/home/car-2.png", title: "Vehicle 2", subtitle: "Description 2" },
    { src: "/assets/home/car-3.png", title: "Vehicle 3", subtitle: "Description 3" },
    { src: "/assets/home/car-1.png", title: "Vehicle 4", subtitle: "Description 4" },
    { src: "/assets/home/car-2.png", title: "Vehicle 5", subtitle: "Description 5" },
    { src: "/assets/home/car-3.png", title: "Vehicle 6", subtitle: "Description 6" },
    { src: "/assets/home/car-1.png", title: "Vehicle 7", subtitle: "Description 7" },
    { src: "/assets/home/car-2.png", title: "Vehicle 8", subtitle: "Description 8" },
    { src: "/assets/home/car-3.png", title: "Vehicle 9", subtitle: "Description 9" },
  ];

  return (
    <div className="flex justify-center items-center">
   <div className="container px-6 md:px-20 py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle, index) => (
          <VehicalCard
            key={index}
            src={vehicle.src}
            title={vehicle.title}
            subtitle={vehicle.subtitle}
          />
        ))}
      </div>
    </div>
    </div>
 
  );
};

export default FleetCardsSection;
