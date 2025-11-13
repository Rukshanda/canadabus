import Image from "next/image";
import { CheckCircle, MapPin, Calendar } from "lucide-react";

const OrderPlacedSection = () => {
  return (
    <section className="flex flex-col items-center justify-center bg-white font-barlow px-4 py-10">
      {/* Confirmation Icon */}
      <div className="flex flex-col items-center text-center space-y-2">
        <CheckCircle className="w-14 h-14 text-primary-accent" />
        <h2 className="text-2xl font-semibold">You're All Set!</h2>
        <p className="text-gray-500 text-sm">
          Your taxi is booked. We've sent you a confirmation email with all the details.
        </p>
      </div>

      {/* Map */}
      <div className="mt-6 w-full max-w-4xl rounded-light overflow-hidden shadow-custom">
        <Image
          src="/assets/map.jpg" // replace with your actual map image
          alt="Map showing route"
          width={1000}
          height={300}
          className="w-full h-[300px] object-cover"
        />
      </div>

      {/* Reservation Card (visible in mobile view prominently) */}
      {/* <div className="mt-10 w-full max-w-sm md:max-w-md bg-gray-50 rounded-2xl shadow-custom border border-gray-200 p-6 text-center md:hidden">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
            <CheckCircle className="text-white w-6 h-6" />
          </div>
          <p className="text-gray-600 text-sm">Great choice, John Doe</p>
          <h3 className="text-lg font-semibold uppercase">
            Your Reservation is Confirmed
          </h3>
          <p className="text-gray-500 text-sm">
            We’ve sent a confirmation email to <br />
            <span className="font-medium">doejohn3g@gmail.com</span>
          </p>
        </div>

        <div className="mt-6 border rounded-xl bg-white shadow-sm p-5 text-left">
          <p className="text-xs text-gray-500 mb-3">
            Reservation Number <span className="font-semibold">972651338</span>
          </p>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-sm font-semibold">Pickup</p>
                <p className="text-gray-600 text-sm">Portland Int Airport</p>
                <p className="text-xs text-gray-500">Thu, October 16, 2025 at 12:00 PM</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Calendar className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-sm font-semibold">Return</p>
                <p className="text-gray-600 text-sm">Portland Int Airport</p>
                <p className="text-xs text-gray-500">Mon, December 15, 2025 at 12:00 PM</p>
              </div>
            </div>
          </div>

          <button className="mt-6 w-full bg-black text-white text-sm py-2 rounded-md hover:bg-gray-900 transition">
            View All Details
          </button>
        </div>
      </div> */}
    </section>
  );
};

export default OrderPlacedSection;
