"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter, usePathname, useParams } from "next/navigation";
import React from "react";
import { cn } from "@/lib/utils";

const StepBreadcrumb = () => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const id = params?.id;

  // Define steps with proper back paths
  const steps = [
    { path: "/", label: "1", text: "Booking Options", backPath: "/" },
    { path: "/select-bus", label: "2", text: "Select Bus", backPath: "/" },
    { path: "/passenger-details", label: "3", text: "Passenger Details", backPath: "/select-bus" },
    { path: "/booking", label: "1", text: "Booking Options", backPath: "/" },
  ];

  // Find current step - exact match
  const currentStep = steps.find((step) => step.path === pathname);
  
  const handleBack = () => {
    // Handle specific routes
    if (pathname === "/select-bus") {
      router.push("/");
      return;
    }
    if (pathname === "/passenger-details") {
      router.push("/select-bus");
      return;
    }
    if (currentStep?.backPath && currentStep.backPath !== pathname) {
      router.push(currentStep.backPath);
    } else {
      router.back();
    }
  };

  // Don't show breadcrumb on home page
  if (pathname === "/") {
    return null;
  }

  // Show only the relevant steps based on current path
  const bookingSteps = [
    { path: "/", label: "1", text: "Booking" },
    { path: "/select-bus", label: "2", text: "Select Bus" },
    { path: "/passenger-details", label: "3", text: "Details" },
  ];
  
  // Find which step we're on
  let activeIndex = -1;
  if (pathname === "/" || pathname === "/select-bus" || pathname === "/passenger-details") {
    activeIndex = bookingSteps.findIndex(s => s.path === pathname);
    if (activeIndex === -1 && pathname === "/") activeIndex = 0;
  }

  return (
    <>
      {/* Back Button */}
      <div className="w-full bg-white border-b border-gray-200 py-3 sm:py-4 mt-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-16">
          <button
            onClick={handleBack}
            type="button"
            className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base lg:text-lg font-semibold text-gray-900 hover:text-secondary-accent transition-all cursor-pointer py-2 px-3 sm:px-4 rounded-md hover:bg-gray-100 border border-transparent hover:border-gray-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-accent font-bold" strokeWidth={2.5} />
            <span className="font-barlow-condensed">Back</span>
          </button>
        </div>
      </div>

      {/* Step Circles - Mobile Only */}
      {(pathname === "/" || pathname === "/select-bus" || pathname === "/passenger-details") && (
        <div className="sm:hidden py-3 bg-white border-b border-gray-200">
          <div className="flex items-center justify-center gap-3 sm:gap-4 px-4">
            {bookingSteps.map((step, index) => {
              const isActive = step.path === pathname || (pathname === "/" && index === 0);
              const isCompleted = activeIndex > index;

              return (
                <React.Fragment key={step.path}>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div
                      className={cn(
                        "flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full text-white text-xs sm:text-sm font-semibold transition-colors",
                        isActive
                          ? "bg-secondary-accent"
                          : isCompleted
                          ? "bg-secondary-accent/70"
                          : "bg-gray-400"
                      )}
                    >
                      {step.label}
                    </div>

                    {isActive && (
                      <span className="text-xs sm:text-sm font-semibold text-gray-900">
                        {step.text}
                      </span>
                    )}
                  </div>

                  {index < bookingSteps.length - 1 && (
                    <div
                      className={cn(
                        "w-8 sm:w-12 h-0.5",
                        isCompleted ? "bg-[#a5b0c0]" : "bg-[#d1d5db]"
                      )}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default StepBreadcrumb;
