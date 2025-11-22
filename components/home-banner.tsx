"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Clock } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Script from "next/script";
import GoogleAutocomplete from "./google-autocomplete";
import { useBookingStep1 } from "@/store/booking-store";
import { bookingStep1Schema, type BookingStep1FormData } from "@/lib/schemas/validation-schemas";
import { formatTodayDate } from "@/lib/utils/date-utils";

const HomeBanner: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    pickupLocation,
    setPickupLocation,
    dropoffLocation,
    setDropoffLocation,
    duration,
    setDuration,
    date,
    setDate,
  } = useBookingStep1();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm<BookingStep1FormData>({
    resolver: zodResolver(bookingStep1Schema),
    defaultValues: {
      pickupLocation: pickupLocation || "",
      dropoffLocation: dropoffLocation || "",
      date: date || formatTodayDate(),
      duration: duration || 1,
    },
    mode: "onChange",
  });

  // Sync form with store
  useEffect(() => {
    setValue("pickupLocation", pickupLocation);
    setValue("dropoffLocation", dropoffLocation);
    setValue("duration", duration);
    setValue("date", date);
  }, [pickupLocation, dropoffLocation, duration, date, setValue]);

  // Watch form values and sync to store
  const watchedPickup = watch("pickupLocation");
  const watchedDropoff = watch("dropoffLocation");
  const watchedDuration = watch("duration");
  const watchedDate = watch("date");

  useEffect(() => {
    if (watchedPickup !== pickupLocation) {
      setPickupLocation(watchedPickup);
      trigger("pickupLocation");
    }
  }, [watchedPickup, pickupLocation, setPickupLocation, trigger]);

  useEffect(() => {
    if (watchedDropoff !== dropoffLocation) {
      setDropoffLocation(watchedDropoff);
      trigger("dropoffLocation");
    }
  }, [watchedDropoff, dropoffLocation, setDropoffLocation, trigger]);

  useEffect(() => {
    if (watchedDuration !== duration) {
      setDuration(watchedDuration);
      trigger("duration");
    }
  }, [watchedDuration, duration, setDuration, trigger]);

  useEffect(() => {
    if (watchedDate !== date) {
      setDate(watchedDate);
      trigger("date");
    }
  }, [watchedDate, date, setDate, trigger]);

  // ----------------------
  // Handle Booking
  // ----------------------
  const onSubmit = async (data: BookingStep1FormData) => {
    setLoading(true);
    setPickupLocation(data.pickupLocation);
    setDropoffLocation(data.dropoffLocation);
    setDuration(data.duration);
    setDate(data.date);
    setTimeout(() => {
      setLoading(false);
      router.push("/select-bus");
    }, 500);
  };

  // Memoize hour options
  const hourOptions = useMemo(() => Array.from({ length: 10 }, (_, i) => i + 1), []);

  return (
    <>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_API_KEY}&libraries=places`}
        strategy="beforeInteractive"
      />

      <section className="relative w-full h-full md:min-h-[120vh] flex items-center justify-center text-white font-barlow-condensed overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/home/home-bg.png')" }}
        />
        <div className="absolute inset-0 bg-secondary-accent/50" />

        <div className="relative z-10 container mx-auto px-6 md:px-20 pt-35 pb-20 flex flex-col gap-5">
          {/* Title & Description */}
          <div className="w-full md:w-1/2 text-center md:text-left flex flex-col gap-5 items-center md:items-start">
            <div className="w-full md:w-1/2">
              <h1 className="text-white text-10xl md:text-12xl font-semibold leading-20 md:leading-100 tracking-tight-large">
                <span className="text-primary-accent"> EDMONTON'S </span>
                <span className="block md:hidden">PREMIER LUXURY TRANSPORT</span>
                <span className="hidden md:block">PREMIER LUXURY TRANSPORTATION</span>
              </h1>
            </div>
            <p className="mt-4 text-base md:text-2xl text-gray-200 leading-[28.8px] tracking-tight-small font-medium">
              WITH OVER 20 YEARS OF EXPERIENCE SERVING ALBERTA AND THE SURROUNDING REGION, WE
              SPECIALIZE IN UNFORGETTABLE TRAVEL FOR WEDDINGS, GRADUATIONS, CORPORATE EVENTS, NIGHTS
              OUT, AND AIRPORT TRANSFERS.
            </p>
          </div>

          {/* === Booking Bar (Desktop) === */}
          <form onSubmit={handleSubmit(onSubmit)} className="hidden md:flex bg-white backdrop-blur-sm rounded-light mt-8 py-4 px-8 items-center gap-4">
            {/* Pickup */}
            <div className="flex flex-col w-[355px]">
              <div className={`flex items-center border rounded-light px-3 bg-white h-[79px] ${errors.pickupLocation ? "border-red-500" : "border-border-accent"}`}>
                <MapPin className={`w-8 h-8 flex-shrink-0 ${errors.pickupLocation ? "text-red-500" : "text-text-accent"}`} />
                <div className="flex flex-col justify-center w-full ml-2 gap-0.5">
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <Controller
                    name="pickupLocation"
                    control={control}
                    render={({ field }) => (
                      <GoogleAutocomplete
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value);
                          setPickupLocation(value);
                        }}
                        placeholder="Enter Location"
                        className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0"
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Drop-off */}
            <div className="flex flex-col w-[355px]">
              <div className={`flex items-center border rounded-light px-3 bg-white h-[79px] ${errors.dropoffLocation ? "border-red-500" : "border-border-accent"}`}>
                <MapPin className={`w-8 h-8 flex-shrink-0 ${errors.dropoffLocation ? "text-red-500" : "text-text-accent"}`} />
                <div className="flex flex-col justify-center w-full ml-2 gap-0.5">
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Drop-off Location
                  </label>
                  <Controller
                    name="dropoffLocation"
                    control={control}
                    render={({ field }) => (
                      <GoogleAutocomplete
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value);
                          setDropoffLocation(value);
                        }}
                        placeholder="Enter Location"
                        className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0"
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Duration - Desktop */}
            <div className="flex flex-col w-[355px]">
              <div className={`flex items-center border rounded-light px-3 bg-white h-[79px] ${errors.duration ? "border-red-500" : "border-border-accent"}`}>
                <Clock className={`w-8 h-8 flex-shrink-0 ${errors.duration ? "text-red-500" : "text-text-accent"}`} />
                <div className="flex flex-col justify-center w-full ml-2 gap-0.5">
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Duration
                  </label>
                  <Controller
                    name="duration"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value?.toString()}
                        onValueChange={(val) => {
                          field.onChange(Number(val));
                          setDuration(Number(val));
                        }}
                      >
                        <SelectTrigger className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none w-full justify-between h-auto">
                          <SelectValue placeholder="Select hours" />
                        </SelectTrigger>
                        <SelectContent>
                          {hourOptions.map((hour) => (
                            <SelectItem key={hour} value={`${hour}`}>
                              {hour} hour{hour > 1 ? "s" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              type="submit"
              disabled={loading}
              className={`bg-secondary-accent text-white font-bold text-xl md:text-2xl rounded-light px-3 py-2 w-[355px] h-[79px] flex items-center justify-center gap-2 transition mt-0 ${loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
                }`}
            >
              {loading ? "Loading..." : "BOOK NOW"}
            </button>
          </form>

          {/* === Booking Bar (Mobile) === */}
          <section className="md:hidden w-full bg-white py-6">
            <form onSubmit={handleSubmit(onSubmit)} className="container mx-auto px-6 flex flex-col gap-4">
              {/* Pickup */}
              <div className="flex flex-col w-full">
                <div className={`flex items-center border rounded-light px-3 bg-white h-[70px] ${errors.pickupLocation ? "border-red-500" : "border-border-accent"}`}>
                  <MapPin className={`w-8 h-8 flex-shrink-0 ${errors.pickupLocation ? "text-red-500" : "text-text-accent"}`} />
                  <div className="flex flex-col justify-center w-full ml-2 gap-0.5">
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Pickup Location
                    </label>
                    <Controller
                      name="pickupLocation"
                      control={control}
                      render={({ field }) => (
                        <GoogleAutocomplete
                          value={field.value}
                          onChange={(value) => {
                            field.onChange(value);
                            setPickupLocation(value);
                          }}
                          placeholder="Enter Location"
                          className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none"
                          error={errors.pickupLocation?.message}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Drop-off */}
              <div className="flex flex-col w-full">
                <div className={`flex items-center border rounded-light px-3 bg-white h-[70px] ${errors.dropoffLocation ? "border-red-500" : "border-border-accent"}`}>
                  <MapPin className={`w-8 h-8 flex-shrink-0 ${errors.dropoffLocation ? "text-red-500" : "text-text-accent"}`} />
                  <div className="flex flex-col justify-center w-full ml-2 gap-0.5">
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Drop-off Location
                    </label>
                    <Controller
                      name="dropoffLocation"
                      control={control}
                      render={({ field }) => (
                        <GoogleAutocomplete
                          value={field.value}
                          onChange={(value) => {
                            field.onChange(value);
                            setDropoffLocation(value);
                          }}
                          placeholder="Enter Location"
                          className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none"
                          error={errors.dropoffLocation?.message}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div className="flex flex-col w-full">
                <div className={`flex items-center border rounded-light px-3 bg-white h-[70px] ${errors.duration ? "border-red-500" : "border-border-accent"}`}>
                  <Clock className={`w-8 h-8 flex-shrink-0 ${errors.duration ? "text-red-500" : "text-text-accent"}`} />
                  <div className="flex flex-col justify-center w-full ml-2 gap-0.5">
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Duration
                    </label>
                    <Controller
                      name="duration"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value?.toString() || ""}
                          onValueChange={(val) => {
                            field.onChange(Number(val));
                            setDuration(Number(val));
                          }}
                        >
                          <SelectTrigger className="w-full text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none justify-between h-auto">
                            <SelectValue placeholder="Select hours" />
                          </SelectTrigger>
                          <SelectContent>
                            {hourOptions.map((hour) => (
                              <SelectItem key={hour} value={`${hour}`}>
                                {hour} hour{hour > 1 ? "s" : ""}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                disabled={loading}
                className={`bg-primary-accent text-secondary-accent font-bold text-xl md:text-2xl rounded-light font-barlow-condensed px-3 py-2 h-[70px] flex items-center justify-center gap-2 transition ${loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
                  }`}
              >
                {loading ? "Loading..." : "SEARCH"}
              </button>
            </form>
          </section>
        </div>
      </section>
    </>
  );
};

export default HomeBanner;
