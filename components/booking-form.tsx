"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useBookingStore } from "@/lib/store/useBookingStore";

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
} from "lucide-react";
import Image from "next/image";

export default function BookingForm() {
  const [showRideDetails, setShowRideDetails] = useState(false);

  const { selectedBus, pickupLocation, dropoffLocation, duration , date} = useBookingStore();

  if (!selectedBus) {
    return <p className="text-center py-10">No bus selected. Please go back and select one.</p>;
  }


  const gratuity = selectedBus.price * 0.15;
  const gst = selectedBus.price * 0.05;
  const total = selectedBus.price + gratuity + gst;

  return (
    <section className="flex justify-center items-center">
      {/* ---------- DESKTOP VERSION (unchanged) ---------- */}
      <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8 w-full container py-10 font-barlow-condensed px-4 md:px-20">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          {/* Pickup Trip Details */}
          <Card className="shadow-md border border-gray-200 rounded-lg">
            <CardHeader className="">
              <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2  border-b border-[#A7A7AA] pb-3">
                <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-lg relative z-10">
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
                    <p className="text-text-accent text-base">
                      West O'Hare Avenue, Chicago, IL, USA
                    </p>
                  </div>
                </div>

                {/* Connector line */}
                <div className="absolute left-[13px] h-[44px] top-[28px] w-[3px] bg-gray-300" />

                {/* Drop Location */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-secondary-acbg-secondary-accent font-semibold text-base">
                        {dropoffLocation || "Chicago Downtown"}
                    </p>
                    <p className="text-text-accent text-base">
                      South Cicero Avenue, Chicago, IL, USA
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
          <Card className="shadow-md border border-gray-200">
            <CardHeader className="pb-2 flex justify-between items-center">
              <CardTitle className="text-base text-gray-800 font-semibold flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-secondary-acbg-secondary-accent" />
                Price Breakdown
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className=" py-2 px-4 rounded-full text-secondary-accent bg-[#D9D9D9]"
              >
                <Pencil className="w-4 h-4" />
                Edit
              </Button>
            </CardHeader>

            <CardContent className="text-base space-y-2">
              <div className="border-b border-dotted border-[#A7A7AA] pb-2 w-full">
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
                <p className="font-medium text-gray-700 text-base">Total price</p>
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
        <Card className="lg:col-span-2 shadow-md border border-gray-200">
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
                      className="w-8 h-8 rounded-full border border-secondary-accent bg-gray-100 flex items-center justify-center text-gray-600 shadow-sm"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="flex flex-col items-end gap-10 text-xs">
                <Button className="bg-secondary-accent text-[10px] flex items-center gap-4 text-white hover:bg-gray-800 px-12 rounded-lg">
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

          <CardContent className="space-y-6">
            <h3 className="font-semibold text-base text-gray-800">Passenger Details</h3>

            {/* Passenger Form */}
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField icon={User} placeholder="Full Name" />
              <InputField icon={Mail} placeholder="Email Address" />
              <InputField icon={Phone} placeholder="+1" />
              <InputField icon={Calendar} placeholder="Fri November 11, 2025" />
              <div className="md:col-span-2">
                <InputField icon={Clock} placeholder="1:00 pm" />
              </div>
            </form>

            {/* Additional Info */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="additional" />
                <Label htmlFor="additional" className="text-base">
                  Additional Information
                </Label>
              </div>
              <span className="font-semibold font-barlow-condensed text-sm">Additional Notes</span>
              <Textarea
                id="notes"
                placeholder="Write your message here......."
                className="mt-1 min-h-[100px]"
              />
            </div>

            {/* Continue Button */}
            <div className="pt-4 text-right">
              <Button className="bg-secondary-accent text-white hover:bg-gray-800 px-8 py-6 rounded-lg">
                CONTINUE TO PAYMENT
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ---------- MOBILE VERSION (new) ---------- */}
      <div className="md:hidden w-full container py-6 px-4 font-barlow-condensed space-y-6">
        <Button
          variant="outline"
          onClick={() => setShowRideDetails(!showRideDetails)}
          className="w-full flex justify-between text-sm border border-gray-300 rounded-md px-4 py-3"
        >
          <span>Ride Details</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showRideDetails ? "rotate-180" : ""}`}
          />
        </Button>

        {showRideDetails && (
          <div className="bg-gray-50 rounded-md border border-gray-200 p-4 space-y-2">
            <Image
              src="/assets/home/car-2.png"
              alt="Party Bus"
              width={300}
              height={120}
              className="rounded-md mx-auto"
            />
            <p className="font-bold text-base text-center mt-2">PARTY BUS (20 PASSENGERS)</p>
            <p className="text-xs text-gray-500 text-center">
              Lincoln Continental, Cadillac XTS, Cadillac CTS
            </p>
            <div className="flex justify-center gap-3 mt-3">
              {[Wifi, Bluetooth, Music, RockingChair].map((Icon, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600"
                >
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
            <div className="text-center mt-3">
              <p className="text-xl font-bold">$1800</p>
              <p className="text-xs text-gray-600">Includes 15% gratuity and 5% GST</p>
            </div>
          </div>
        )}

        {/* Mobile Form */}
        <Card className="shadow-md border border-gray-200">
          <CardContent className="space-y-4 p-6">
            <h3 className="font-semibold text-base text-gray-800 mb-4">Passenger Details</h3>

            <form className="grid grid-cols-1 gap-4">
              <InputField icon={User} placeholder="Full Name" />
              <InputField icon={Mail} placeholder="Email Address" />
              <InputField icon={Phone} placeholder="+1" />
              <InputField icon={Calendar} placeholder="Fri November 11, 2025" />
              <InputField icon={Clock} placeholder="1:00 pm" />
            </form>

            <div className="pt-4 space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="additionalMobile" />
                <Label htmlFor="additionalMobile" className="text-base">
                  Additional Information
                </Label>
              </div>
              <span className="font-semibold font-barlow-condensed text-sm">Additional Notes</span>
              <Textarea
                id="notesMobile"
                placeholder="Write your message here......."
                className="mt-1 min-h-[100px]"
              />
            </div>

            <div className="pt-4">
              <Button className="w-full bg-secondary-accent text-white hover:bg-gray-800 py-4 rounded-lg">
                CONTINUE TO PAYMENT
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function InputField({ icon: Icon, placeholder }: { icon: React.ElementType; placeholder: string }) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
      <Input placeholder={placeholder} className="pl-9 h-12 bg-[#F3F3F3] border border-[#A7A7AA]" />
    </div>
  );
}
