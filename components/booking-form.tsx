"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  useSelectedBus,
  usePickupLocation,
  useDropoffLocation,
  useDate,
  useFullName,
  useSetFullName,
  useEmail,
  useSetEmail,
  usePhone,
  useSetPhone,
  useTripDate,
  useSetTripDate,
  useTripTime,
  useSetTripTime,
  useNotes,
  useSetNotes
} from "@/store/booking-store";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

import {
  Calendar,
  Mail,
  Phone,
  User,
  MapPin,
  ArrowRight,
  Info,
  CheckCircle2,
  Edit3,
  Wifi,
  Bluetooth,
  Music,
  RockingChair,
  Clock,
  Pencil,
  ChevronDown,
  Loader,
} from "lucide-react";
import Image from "next/image";
import axiosInstance from "@/lib/axios/axiosInstance";
import { loadStripe } from "@stripe/stripe-js";

export default function BookingForm() {
  const [showRideDetails, setShowRideDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  // Individual selectors for better performance
  const fullName = useFullName();
  const setFullName = useSetFullName();
  const email = useEmail();
  const setEmail = useSetEmail();
  const phone = usePhone();
  const setPhone = useSetPhone();
  const tripDate = useTripDate();
  const setTripDate = useSetTripDate();
  const tripTime = useTripTime();
  const setTripTime = useSetTripTime();
  const notes = useNotes();
  const setNotes = useSetNotes();

  const selectedBus = useSelectedBus();
  const pickupLocation = usePickupLocation();
  const dropoffLocation = useDropoffLocation();
  const date = useDate();

  if (!selectedBus) {
    return <p className="text-center py-10">No bus selected. Please go back and select one.</p>;
  }

  const gratuity = selectedBus.price * 0.15;
  const gst = selectedBus.price * 0.05;
  const total = selectedBus.price + gratuity + gst;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Create booking in DB with pending status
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
            name: selectedBus.title,
            price: selectedBus.price,
          },
        },
      });

      const bookingId = bookingResponse.booking.reservation_number;
      const { data: sessionData } = await axiosInstance.post("/checkout", {
        bookingId,
        amount: Math.round(total * 100),
      });
      console.log("strip darata", sessionData)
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
    <section className="flex justify-center items-center">
      {/* ---------- DESKTOP VERSION ---------- */}
      <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8 w-full container py-20 font-barlow-condensed  px-4 md:px-20">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          {/* Pickup Trip Details */}
          <Card className="shadow-custom rounded-light">
            <CardHeader className="">
              <CardTitle className="text-base font-semibold text-secondary-accent flex items-center gap-2  border-b border-form-border-color pb-3">
                <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-light relative z-10">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
                Pickup Trip Details
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex flex-col space-y-6 relative">
                {/* Pickup Location */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-secondary-accent font-semibold text-base">
                      {pickupLocation || "Chicago O'Hare International Airport"}
                    </p>
                  </div>
                </div>

                {/* Connector line */}
                <div className="absolute left-[13px] h-11 top-7 w-[3px] bg-[#878686]" />

                {/* Drop Location */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-secondary-acbg-secondary-accent font-semibold text-base">
                      {dropoffLocation || "Chicago Downtown"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Date Section */}
              <div className="flex items-center gap-2 text-text-accent text-base pt-5">
                <Calendar className="w-4 h-4 text-secondary-accent" />
                <span>{date}</span>
              </div>
            </CardContent>
          </Card>

          {/* Price Breakdown */}
          <Card className="shadow-custom">
            <CardHeader className="pb-2 flex justify-between items-center">
              <CardTitle className="text-base text-secondary-accent font-semibold flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-secondary-acbg-secondary-accent" />
                Price Breakdown
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className=" py-2 px-4 rounded-full text-secondary-accent bg-gray-300"
              >
                <Pencil className="w-4 h-4" />
                Edit
              </Button>
            </CardHeader>

            <CardContent className="text-base space-y-2">
              <div className="border-b border-dotted border-form-border-color pb-2 w-full">
                <div className="flex justify-between">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 flex items-center justify-center bg-secondary-accent text-white rounded-sm relative z-10">
                      <ArrowRight className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-semibold">Pickup</span>
                  </div>

                  <span className="font-semibold text-base">${selectedBus.price}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <p className="font-medium text-black text-base">Total price</p>
                <p className="text-base font-semibold">${total}</p>
              </div>

              <ul className="text-xs text-text-accent pt-2 space-y-1">
                <li className="flex items-center gap-2 text-secondary-accent font-semibold">
                  <Info className="w-3 h-3" /> Tolls will be additional if applicable.
                </li>
                <li className="flex items-center gap-2">
                  <Info className="w-3 h-3" /> 15% gratuity
                </li>
                <li className="flex items-center gap-2">
                  <Info className="w-3 h-3" /> 5% GST
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <Card className="lg:col-span-2 shadow-custom">
          <CardHeader className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <Image
                src={selectedBus.image}
                alt={selectedBus.title}
                width={120}
                height={80}
                className="rounded-md"
              />
              <div>
                <div className="flex justify-between items-center gap-20">
                  <CardTitle className="text-lg font-bold text-secondary-accent flex items-center gap-1">
                    <span>
                      {selectedBus.title.toUpperCase()} ({selectedBus.passengers})
                    </span>
                    <Info className="w-4 h-4" />
                  </CardTitle>
                  <p className="text-2xl font-bold text-secondary-acbg-secondary-accent">
                    ${total}
                  </p>
                </div>

                <p className="text-xs text-text-accent mt-1">
                  Lincoln Continental, Cadillac XTS, Cadillac CTS
                </p>

                <div className="flex gap-3 mt-3">
                  {[Wifi, Bluetooth, Music, RockingChair].map((Icon, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-full border border-secondary-accent bg-icon-bg-cl flex items-center justify-center text-secondary-accent shadow-sm"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="flex flex-col items-end gap-10 text-xs">
                <Button className="bg-secondary-accent text-[10px] flex items-center gap-4 text-white hover:bg-secondary-accent px-12 rounded-light">
                  <span>Select Vehicle</span>
                  <ArrowRight className="w-0.5 h-0.5" />
                </Button>
                <div className="flex flex-col gap-2 items-center">
                  <div className="flex items-center gap-1 text-gray-600">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    <span>15% gratuity</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    <span>5% GST</span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 text-base">
            <h3 className="font-semibold text-base text-secondary-accent">Passenger Details</h3>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
              <Input
                icon={User}
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Input
                icon={Mail}
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="relative">
                <Phone className="absolute left-3 top-4 h-4 w-4 text-form-icon-color z-10" />

                <PhoneInput
                  international
                  defaultCountry="CA"
                  value={phone}
                  onChange={(value) => setPhone(value || "")}
                  className="pl-9 h-12 flex items-center bg-form-input-color border border-form-border-color rounded-md text-base w-full"
                />
              </div>

              <Input
                icon={Calendar}
                placeholder="Trip Date"
                type="date"
                value={tripDate}
                onChange={(e) => setTripDate(e.target.value)}
              />
              <div className="relative">
                <Clock className="absolute left-3 top-4 h-4 w-4 text-form-icon-color" />

                <input
                  type="time"
                  value={tripTime}
                  onChange={(e) => setTripTime(e.target.value)}
                  className="pl-9 h-12 bg-form-input-color border border-form-border-color rounded-md text-base w-full"
                  step={60} // minute increments (Canada)
                />
              </div>
              <div className="md:col-span-2 text-base">
                <Textarea
                  placeholder="Additional Notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 min-h-[100px]"
                />
              </div>

              <div className="md:col-span-2 text-right">
                <Button
                  type="submit"
                  disabled={loading} // disable while loading
                  className="bg-secondary-accent text-white hover:bg-gray-800 px-8 py-6 rounded-lg flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <Loader className="animate-spin w-5 h-5" />
                  ) : (
                    "CONTINUE TO PAYMENT"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* ---------- MOBILE VERSION ---------- */}
      <div className="md:hidden w-full container py-10 px-4 font-barlow-condensed space-y-6">
        <Button
          variant="outline"
          onClick={() => setShowRideDetails(!showRideDetails)}
          className="w-full flex justify-between text-white font-plus-jakarta-sans font-semibold h-full  text-base bg-secondary-accent rounded-light px-4 py-4"
        >
          <span>Ride Details</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showRideDetails ? "rotate-180" : ""}`}
          />
        </Button>

        {showRideDetails && (
          <div className="bg-gray-50 rounded-md p-4 space-y-2">
            <Image
              src={selectedBus.image}
              alt="Party Bus"
              width={300}
              height={120}
              className="rounded-md mx-auto"
            />
            <p className="font-bold text-base text-center mt-2">
              PARTY BUS ({selectedBus.passengers} PASSENGERS)
            </p>
            <p className="text-xs text-gray-500 text-center">
              Lincoln Continental, Cadillac XTS, Cadillac CTS
            </p>
            <div className="flex justify-center gap-3 mt-3">
              {[Wifi, Bluetooth, Music, RockingChair].map((Icon, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border border-secondary-accent flex items-center justify-center text-secondary-accent"
                >
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
            <div className="text-center mt-3">
              <p className="text-xl font-bold">${total}</p>
              <p className="text-xs text-gray-600">Includes 15% gratuity and 5% GST</p>
            </div>
          </div>
        )}

        <Card className="shadow-custom border border-gray-200">
          <CardContent className="space-y-4 p-6">
            <h3 className="font-semibold text-base text-secondary-accent mb-4">
              Passenger Details
            </h3>

            <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
              <Input
                icon={User}
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Input
                icon={Mail}
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="relative">
                <Phone className="absolute left-3 top-4 h-4 w-4 text-form-icon-color z-10" />

                <PhoneInput
                  international
                  defaultCountry="CA"
                  value={phone}
                  onChange={(value) => setPhone(value || "")}
                  className="pl-9 h-12 flex items-center bg-form-input-color border border-form-border-color rounded-md text-base w-full"
                />
              </div>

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
              <Textarea
                placeholder="Additional Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 min-h-[100px]"
              />
              <Button
                type="submit"
                disabled={loading} // disable while loading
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