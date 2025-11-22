"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import DateTimePicker from "@/components/date-time-picker";

import { useBookingStep1, useBookingStep3, useBookingStep2 } from "@/store/booking-store";
import { passengerDetailsSchema, type PassengerDetailsFormData } from "@/lib/schemas/validation-schemas";
import { bookingStep1Schema } from "@/lib/schemas/validation-schemas";
import { cn } from "@/lib/utils";

export default function BookingForm() {
  const router = useRouter();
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

  // Protect route - check if required data exists
  useEffect(() => {
    const validateRoute = () => {
      // Check step 1 data
      const step1Validation = bookingStep1Schema.safeParse({
        pickupLocation,
        dropoffLocation,
        date: date || new Date().toISOString().split("T")[0],
        duration,
      });

      if (!step1Validation.success || !pickupLocation || !dropoffLocation || !duration) {
        router.push("/");
        return;
      }

      // Check if bus is selected
      if (!selectedBus) {
        router.push("/select-bus");
        return;
      }
    };

    validateRoute();
  }, [pickupLocation, dropoffLocation, duration, date, selectedBus, router]);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm<PassengerDetailsFormData>({
    resolver: zodResolver(passengerDetailsSchema),
    defaultValues: {
      fullName: fullName || "",
      email: email || "",
      phone: phone || "",
      tripDate: tripDate || "",
      tripTime: tripTime || "",
      notes: notes || "",
    },
    mode: "onChange",
  });

  // Sync form with store
  useEffect(() => {
    setValue("fullName", fullName);
    setValue("email", email);
    setValue("phone", phone);
    setValue("tripDate", tripDate);
    setValue("tripTime", tripTime);
    setValue("notes", notes || "");
  }, [fullName, email, phone, tripDate, tripTime, notes, setValue]);

  // Watch form values and sync to store
  const watchedFullName = watch("fullName");
  const watchedEmail = watch("email");
  const watchedPhone = watch("phone");
  const watchedTripDate = watch("tripDate");
  const watchedTripTime = watch("tripTime");
  const watchedNotes = watch("notes");

  useEffect(() => {
    if (watchedFullName !== fullName) {
      setFullName(watchedFullName);
      trigger("fullName");
    }
  }, [watchedFullName, fullName, setFullName, trigger]);

  useEffect(() => {
    if (watchedEmail !== email) {
      setEmail(watchedEmail);
      trigger("email");
    }
  }, [watchedEmail, email, setEmail, trigger]);

  useEffect(() => {
    if (watchedPhone !== phone) {
      setPhone(watchedPhone);
      trigger("phone");
    }
  }, [watchedPhone, phone, setPhone, trigger]);

  useEffect(() => {
    if (watchedTripDate !== tripDate) {
      setTripDate(watchedTripDate);
      trigger("tripDate");
    }
  }, [watchedTripDate, tripDate, setTripDate, trigger]);

  useEffect(() => {
    if (watchedTripTime !== tripTime) {
      setTripTime(watchedTripTime);
      trigger("tripTime");
    }
  }, [watchedTripTime, tripTime, setTripTime, trigger]);

  useEffect(() => {
    if (watchedNotes !== notes) {
      setNotes(watchedNotes || "");
    }
  }, [watchedNotes, notes, setNotes]);

  if (!selectedBus) {
    return (
      <div className="text-center py-8 sm:py-10 text-sm sm:text-base lg:text-lg xl:text-xl font-medium px-4">
        <p>No bus selected. Please go back and select one.</p>
      </div>
    );
  }

  const { basePrice, gratuity, gst, total } = selectedBus.pricing;

  const onSubmit = async (data: PassengerDetailsFormData) => {
    setLoading(true);
    try {
      const { data: bookingResponse } = await axiosInstance.post("/bookings", {
        action: "create",
        bookingData: {
          pickup_location: pickupLocation,
          dropoff_location: dropoffLocation,
          date,
          trip_date: data.tripDate,
          trip_time: data.tripTime,
          full_name: data.fullName,
          email: data.email,
          phone_number: data.phone,
          notes: data.notes || "",
          selectedBus: {
            id: selectedBus.id,
            image: selectedBus.image,
            name: selectedBus.title,
            passengers: selectedBus.passengers,
            rating: selectedBus.rating,
            reviews: selectedBus.reviews,
            features: selectedBus.features,
            hourlyRate: selectedBus.hourlyRate,
            price: total,
            basePrice: basePrice,
            gratuity: gratuity,
            gst: gst,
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
        console.error("Failed to create Stripe session");
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex justify-center items-start font-barlow-condensed py-8 px-4 sm:px-6 lg:px-10 xl:px-20">
      <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* LEFT COLUMN */}
        <div className="space-y-4 sm:space-y-6">
          {/* Pickup & Dropoff */}
          <Card className="shadow-custom rounded-light">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg lg:text-xl font-semibold text-secondary-accent flex items-center gap-2 border-b border-form-border-color pb-3">
                <div className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center bg-secondary-accent text-white rounded-light">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-white" />
                </div>
                Pickup Trip Details
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex flex-col space-y-4 sm:space-y-6 relative text-xs sm:text-sm lg:text-base">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10 flex-shrink-0">
                    <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" />
                  </div>
                  <p className="text-secondary-accent font-semibold text-sm sm:text-base lg:text-lg break-words">{pickupLocation}</p>
                </div>

                <div className="absolute left-[11px] sm:left-[13px] h-8 sm:h-10 lg:h-11 top-6 sm:top-7 w-[2px] sm:w-[3px] bg-[#878686]" />

                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex items-center justify-center bg-secondary-accent text-white rounded-full relative z-10 flex-shrink-0">
                    <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" />
                  </div>
                  <p className="text-secondary-accent font-semibold text-sm sm:text-base lg:text-lg break-words">{dropoffLocation}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-text-accent text-xs sm:text-sm lg:text-base xl:text-lg pt-4 sm:pt-5">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-secondary-accent flex-shrink-0" />
                <span>{date}</span>
              </div>
            </CardContent>
          </Card>

          {/* Price Breakdown */}
          <Card className="shadow-custom">
            <CardHeader className="pb-2 flex justify-between items-center">
              <CardTitle className="text-base sm:text-lg lg:text-xl text-secondary-accent font-semibold flex items-center gap-2">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-secondary-accent" />
                Price Breakdown
              </CardTitle>
            </CardHeader>

            <CardContent className="text-xs sm:text-sm lg:text-base xl:text-lg space-y-1.5 sm:space-y-2">
              <div className="border-b border-dotted border-form-border-color pb-1.5 sm:pb-2 w-full flex justify-between">
                <span className="font-semibold">Base Price</span>
                <span className="font-semibold">C${basePrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Gratuity (15%)</span>
                <span className="font-semibold">C${gratuity.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">GST (5%)</span>
                <span className="font-semibold">C${gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-1.5 sm:pt-2 font-medium text-black">
                <span>Total Price</span>
                <span>C${total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <Card className="lg:col-span-2 shadow-custom">
          <CardHeader className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4 w-full">
              <Image
                src={selectedBus.image}
                alt={selectedBus.title}
                width={120}
                height={80}
                className="rounded-md w-20 h-auto sm:w-24 lg:w-[120px] flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-4 lg:gap-6 xl:gap-10">
                  <CardTitle className="text-base sm:text-lg lg:text-xl font-bold text-secondary-accent break-words">
                    {selectedBus.title.toUpperCase()} ({selectedBus.passengers})
                  </CardTitle>
                  <p className="text-base sm:text-lg lg:text-xl font-bold text-secondary-accent whitespace-nowrap">C${total.toFixed(2)}</p>
                </div>
                <p className="text-xs sm:text-sm lg:text-base text-text-accent mt-1">
                  Lincoln Continental, Cadillac XTS, Cadillac CTS
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg">
            <h3 className="font-semibold text-sm sm:text-base lg:text-lg text-secondary-accent">Passenger Details</h3>

            <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit(onSubmit)}>
              {/* Full Name & Email Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Controller
                    name="fullName"
                    control={control}
                    render={({ field }) => (
                      <Input
                        icon={User}
                        placeholder="Full Name"
                        type="text"
                        value={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          setFullName(e.target.value);
                        }}
                        error={errors.fullName?.message}
                      />
                    )}
                  />
                </div>
                <div>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        icon={Mail}
                        placeholder="Email Address"
                        type="email"
                        value={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          setEmail(e.target.value);
                        }}
                        error={errors.email?.message}
                      />
                    )}
                  />
                </div>
              </div>

              {/* Phone Full Width */}
              <div className="relative w-full">
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <div className="w-full">
                      <div className={cn(
                        "relative h-11 sm:h-12 w-full rounded-md border bg-transparent flex items-center",
                        errors.phone ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/50" : "border-input"
                      )}>
                        <PhoneInput
                          international
                          defaultCountry="CA"
                          value={field.value}
                          onChange={(value) => {
                            field.onChange(value || "");
                            setPhone(value || "");
                          }}
                          className="!border-none !outline-none !shadow-none !bg-transparent h-full w-full pl-3 sm:pl-4 pr-2 sm:pr-3 text-sm sm:text-base [&>input]:!border-none [&>input]:!outline-none [&>input]:!shadow-none [&>input]:!bg-transparent [&>input]:text-sm [&>input]:sm:text-base"
                          numberInputProps={{
                            className: "!border-none !outline-none !shadow-none !bg-transparent h-full w-full text-sm sm:text-base"
                          }}
                        />
                      </div>
                    </div>
                  )}
                />
              </div>

              {/* Trip Date & Trip Time Picker */}
              <div>
                <DateTimePicker
                  selectedDate={watchedTripDate || ""}
                  selectedTime={watchedTripTime || ""}
                  onDateChange={(date) => {
                    setValue("tripDate", date);
                    setTripDate(date);
                    trigger("tripDate");
                  }}
                  onTimeChange={(time) => {
                    setValue("tripTime", time);
                    setTripTime(time);
                    trigger("tripTime");
                  }}
                  dateError={errors.tripDate?.message}
                  timeError={errors.tripTime?.message}
                  minSelectableDate={new Date()}
                />
              </div>

              {/* Additional Notes */}
              <div>
                <Controller
                  name="notes"
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      placeholder="Additional Notes"
                      value={field.value || ""}
                      onChange={(e) => {
                        field.onChange(e.target.value);
                        setNotes(e.target.value);
                      }}
                      className="mt-1 min-h-[100px] w-full"
                      error={errors.notes?.message}
                    />
                  )}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="bg-secondary-accent text-white hover:bg-gray-800 px-6 sm:px-8 py-4 sm:py-5 lg:py-6 rounded-lg flex justify-center items-center gap-2 text-sm sm:text-base lg:text-lg font-semibold w-full cursor-pointer"
              >
                {loading ? (
                  <Loader className="animate-spin w-4 h-4 sm:w-5 sm:h-5" />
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
