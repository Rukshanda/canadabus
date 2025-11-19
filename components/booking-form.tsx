"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

import {
  Calendar,
  Mail,
  Phone,
  User,
  MapPin,
  ArrowRight,
  Clock,
  Loader,
} from "lucide-react";
import Image from "next/image";
import axiosInstance from "@/lib/axios/axiosInstance";

import { useBookingStep1, useBookingStep3, useBookingStep2 } from "@/store/booking-store";

export default function BookingForm() {
  const { pickupLocation, dropoffLocation, date, duration } = useBookingStep1();
  const {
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
  } = useBookingStep3();
  const { selectedBus } = useBookingStep2();

  const [loading, setLoading] = useState(false);

  if (!selectedBus) {
    return <p className="text-center py-10 text-lg md:text-xl font-medium">No bus selected. Please go back and select one.</p>;
  }

  const { basePrice, gratuity, gst, total } = selectedBus.pricing;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data: bookingResponse } = await axiosInstance.post("/bookings", {
        action: "create",
        bookingData: {
          pickup_location: pickupLocation,
          dropoff_location: dropoffLocation,
          date,
          trip_date: tripDate,
          trip_time: tripTime,
          full_name: fullName,
          email,
          phone_number: phone,
          notes,
          selectedBus: {
            image: selectedBus.image,
            name: selectedBus.title,
            price: total,
          },
        },
      });

      const bookingId = bookingResponse.booking.reservation_number;
      const { data: sessionData } = await axiosInstance.post("/checkout", {
        bookingId,
        amount: Math.round(total * 100),
      });

      if (sessionData.url) {
        window.location.href = sessionData.url;
      } else {
        alert("Failed to create Stripe session");
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex justify-center items-start font-barlow-condensed py-10 md:py-20 px-4 md:px-10 lg:px-20">
      <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          {/* Pickup & Dropoff */}
          <Card className="shadow-custom rounded-light">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl font-semibold text-secondary-accent flex items-center gap-2 border-b border-form-border-color pb-3">
                <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-light">
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                Pickup Trip Details
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex flex-col space-y-6 relative text-sm md:text-base">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10">
                    <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </div>
                  <p className="text-secondary-accent font-semibold text-base md:text-lg">{pickupLocation}</p>
                </div>

                <div className="absolute left-[13px] h-11 top-7 w-[3px] bg-[#878686]" />

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10">
                    <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </div>
                  <p className="text-secondary-accent font-semibold text-base md:text-lg">{dropoffLocation}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-text-accent text-base md:text-lg pt-5">
                <Calendar className="w-4 h-4 md:w-5 md:h-5 text-secondary-accent" />
                <span>{date}</span>
              </div>
            </CardContent>
          </Card>

          {/* Price Breakdown */}
          <Card className="shadow-custom">
            <CardHeader className="pb-2 flex justify-between items-center">
              <CardTitle className="text-lg md:text-xl text-secondary-accent font-semibold flex items-center gap-2">
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-secondary-accent" />
                Price Breakdown
              </CardTitle>
            </CardHeader>

            <CardContent className="text-base md:text-lg space-y-2">
              <div className="border-b border-dotted border-form-border-color pb-2 w-full flex justify-between">
                <span className="font-semibold">Base Price</span>
                <span className="font-semibold">${basePrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Gratuity (15%)</span>
                <span className="font-semibold">${gratuity.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">GST (5%)</span>
                <span className="font-semibold">${gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 font-medium text-black">
                <span>Total Price</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <Card className="lg:col-span-2 shadow-custom">
          <CardHeader className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div className="flex items-center gap-4 w-full">
              <Image
                src={selectedBus.image}
                alt={selectedBus.title}
                width={120}
                height={80}
                className="rounded-md"
              />
              <div className="flex-1">
                <div className="flex justify-between items-center gap-10 md:gap-20">
                  <CardTitle className="text-lg md:text-xl font-bold text-secondary-accent">
                    {selectedBus.title.toUpperCase()} ({selectedBus.passengers})
                  </CardTitle>
                  <p className="text-lg md:text-xl font-bold text-secondary-accent">${total.toFixed(2)}</p>
                </div>
                <p className="text-sm md:text-base text-text-accent mt-1">
                  Lincoln Continental, Cadillac XTS, Cadillac CTS
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 text-base md:text-lg">
            <h3 className="font-semibold text-base md:text-lg text-secondary-accent">Passenger Details</h3>

            <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
              {/* Full Name & Email Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  icon={User}
                  placeholder="Full Name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <Input
                  icon={Mail}
                  placeholder="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Phone Full Width */}
              <div className="relative">
                <PhoneInput
                  international
                  defaultCountry="CA"
                  value={phone}
                  onChange={(value) => setPhone(value || "")}
                  className="pl-2 h-10 flex items-center  border border-form-border-color rounded-md text-base w-full focus:border-none focus:ring-none outline-none"
                />
              </div>

              {/* Trip Date & Trip Time Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  icon={Calendar}
                  placeholder="Trip Date"
                  type="date"
                  value={tripDate}
                  onChange={(e) => setTripDate(e.target.value)}
                />
                <Input
                  icon={Clock}
                  placeholder="Trip Time"
                  type="time"
                  value={tripTime}
                  onChange={(e) => setTripTime(e.target.value)}
                />
              </div>

              {/* Additional Notes */}
              <Textarea
                placeholder="Additional Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 min-h-[100px] w-full"
              />

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="bg-secondary-accent text-white hover:bg-gray-800 px-8 py-6 rounded-lg flex justify-center items-center gap-2"
              >
                {loading ? (
                  <Loader className="animate-spin w-5 h-5" />
                ) : (
                  "CONTINUE TO PAYMENT"
                )}
              </Button>
            </form>

          </CardContent>
        </Card>
      </div>
    </section>
  );
}
