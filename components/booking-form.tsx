"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Calendar,
  Mail,
  Phone,
  User,
  MapPin,
  ArrowRight,
  Info,
  CheckCircle2,
  Wifi,
  Bluetooth,
  Music,
  RockingChair,
  Clock,
  Pencil,
  ChevronDown,
  LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function BookingForm() {
  const [showRideDetails, setShowRideDetails] = useState(false);

  return (
    <section className="flex justify-center items-center">
      <div className="w-full container py-10 font-barlow-condensed px-4 md:px-20">
        {/* DESKTOP VERSION */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* Pickup Trip Details */}
            <Card className="shadow-md border border-gray-200 rounded-lg">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2 border-b border-[#A7A7AA] pb-3">
                  <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-lg">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  Pickup Trip Details
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex flex-col space-y-6 relative">
                  {/* Pickup Location */}
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-full">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-secondary-accent font-semibold text-base">
                        Chicago O'Hare International Airpor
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
                    <div className="w-7 h-7 flex items-center justify-center bg-secondary-accent text-white rounded-full">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-secondary-accent font-semibold text-base">
                        Chicago Midway International Airpo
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
                  <span>Tue, Sep 2nd, 2025</span>
                </div>
              </CardContent>
            </Card>

            {/* Price Breakdown */}
            <Card className="shadow-md border border-gray-200">
              <CardHeader className="pb-2 flex justify-between items-center">
                <CardTitle className="text-base text-gray-800 font-semibold flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-secondary-accent" />
                  Price Breakdown
                </CardTitle>
                <Button
                  size="sm"
                  className="py-2 px-4 rounded-full text-secondary-accent bg-[#D9D9D9]"
                >
                  <Pencil className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </CardHeader>

              <CardContent className="text-base space-y-2">
                <div className="border-b border-dotted border-[#A7A7AA] pb-2 w-full">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 flex items-center justify-center bg-secondary-accent text-white rounded-sm">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                      <span className="text-sm font-semibold">Pickup</span>
                    </div>

                    <span className="font-semibold text-base">$1800</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <p className="font-medium text-gray-700 text-base">Total price</p>
                  <p className="text-base font-semibold">$1800</p>
                </div>

                <ul className="text-xs text-text-accent pt-2 space-y-1">
                  <li className="flex items-center gap-2">
                    <Info className="w-3 h-3" /> Tolls will be additional if applicable.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-green-500" /> 15% gratuity
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-green-500" /> 5% GST
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN - Party Bus + Form */}
          <Card className="lg:col-span-2 shadow-md border border-gray-200 rounded-lg">
            <CardHeader className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
              <div className="flex items-center gap-4">
                <Image
                  src="/assets/home/car-2.png"
                  alt="Party Bus"
                  width={120}
                  height={80}
                  className="rounded-md"
                />
                <div>
                  <div className="flex justify-between items-center gap-20">
                    <CardTitle className="text-lg font-bold text-secondary-accent flex items-center gap-1">
                      <span>PARTY BUS (20 PASSENGERS)</span>
                      <Info className="w-4 h-4" />
                    </CardTitle>
                    <p className="text-2xl font-bold text-secondary-accent">$1800</p>
                  </div>

                  <p className="text-xs text-text-accent mt-1">
                    Lincoln Continental, Cadillac XTS, Cadillac CTS
                  </p>

                  {/* Icons */}
                  <div className="flex gap-3 mt-3">
                    {[Wifi, Bluetooth, Music, RockingChair].map((Icon, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border border-secondary-accent bg-gray-100 flex items-center justify-center text-gray-600"
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-right space-y-1">
                <div className="flex flex-col items-end gap-10 text-xs">
                  <Button className="bg-secondary-accent text-[10px] flex items-center gap-2 text-white hover:bg-gray-800 px-10 rounded-lg">
                    Select Vehicle
                    <ArrowRight className="w-3 h-3" />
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

            {/* Passenger Form (desktop) */}
            <PassengerForm />
          </Card>
        </div>

        {/* MOBILE VERSION */}
        <div className="md:hidden flex flex-col space-y-6">
          {/* Mobile ride details toggle */}
          <Button
            variant="outline"
            onClick={() => setShowRideDetails(!showRideDetails)}
            className="w-full flex justify-between text-sm border border-gray-300 rounded-md px-4 py-3"
          >
            <span>Ride Details</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                showRideDetails ? "rotate-180" : ""
              }`}
            />
          </Button>

          {/* Collapsible Ride Details */}
          {showRideDetails && (
            <div className="bg-gray-50 rounded-md border border-gray-200 p-4 space-y-2">
              <Image
                src="/assets/home/car-2.png"
                alt="Party Bus"
                width={300}
                height={120}
                className="rounded-md mx-auto"
              />
              <p className="font-bold text-base text-center mt-2">
                PARTY BUS (20 PASSENGERS)
              </p>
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
                <p className="text-xs text-gray-600">
                  Includes 15% gratuity and 5% GST
                </p>
              </div>
            </div>
          )}

          {/* Passenger Form (mobile) */}
          <PassengerForm isMobile />
        </div>
      </div>
    </section>
  );
}

interface PassengerFormProps {
  isMobile?: boolean;
}

function PassengerForm({ isMobile = false }: PassengerFormProps) {
  return (
    <CardContent className={isMobile ? "p-0" : "space-y-6"}>
      <h3 className="font-semibold text-base text-gray-800 mb-4">Your Details</h3>

      <form className="grid grid-cols-1 gap-4">
        <InputField icon={User} placeholder="Enter your full name" />
        <InputField icon={Mail} placeholder="Enter your email address" />
        <InputField icon={Phone} placeholder="+92 - Your phone number" />
        <InputField icon={Calendar} placeholder="Fri November 11, 2025" />
        <InputField icon={Clock} placeholder="1:00 pm" />
      </form>

      <div className="bg-[#E9F0F5] p-4 rounded-md mt-4 flex justify-between items-center">
        <div>
          <p className="font-semibold text-sm">
            Heading back to Barcelona Airport?
          </p>
          <p className="text-xs text-gray-600">
            Add your return transfer for additional 40.85 EUR.
          </p>
        </div>
        <Button
          variant="outline"
          className="text-xs font-semibold px-3 py-1 rounded-md border"
        >
          Add Now
        </Button>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox id="additional" />
          <Label htmlFor="additional" className="text-sm">
            Additional Notes
          </Label>
        </div>
        <Textarea
          id="notes"
          placeholder="Write your message here..."
          className="min-h-[100px]"
        />
      </div>

      <div className="pt-6 space-y-3">
        <Button className="w-full bg-black text-white py-3 hover:bg-gray-800 rounded-none">
          CONTINUE TO PAYMENT
        </Button>
        {isMobile && (
          <Button variant="outline" className="w-full py-3 rounded-none">
            ← Back to Your Details
          </Button>
        )}
      </div>
    </CardContent>
  );
}

interface InputFieldProps {
  icon: LucideIcon;
  placeholder: string;
}

function InputField({ icon: Icon, placeholder }: InputFieldProps) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
      <Input
        placeholder={placeholder}
        className="pl-9 h-12 bg-[#F3F3F3] border border-[#A7A7AA] w-full"
      />
    </div>
  );
}
