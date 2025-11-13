"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter, usePathname, useParams } from "next/navigation";
import React from "react";
import { cn } from "@/lib/utils";

const StepBreadcrumb = () => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams(); // <-- get dynamic [id]
  const id = params?.id;

  // Update step paths dynamically
  const steps = [
    { path: "/booking", label: "1", text: "Booking Options" },
    { path: `/booking/${id}/booking-form`, label: "2", text: "Transfer Details" },
    { path: `/booking/${id}/payment`, label: "3", text: "Payment Details" },
  ];

  const currentStepIndex = steps.findIndex((step) => step.path === pathname);

  return (
    <div className="w-full border-b border-gray-200 py-4 font-barlow-condensed">
      {/* ✅ DESKTOP VIEW — Back + Current Page Name */}
      <div className="flex justify-center items-center">
        <div className="hidden md:flex items-center justify-between px-4 container md:px-20">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 text-normal font-medium text-gray-800"
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <span className="text-normal font-semibold">
            {steps[currentStepIndex]?.text || "Booking Options"}
          </span>
        </div>
      </div>

      {/* ✅ MOBILE VIEW — Step Circles */}
      <div className="flex md:hidden items-center justify-center gap-4 px-4">
        {steps.map((step, index) => {
          const isActive = index === currentStepIndex;
          const isCompleted = index < currentStepIndex;

          return (
            <React.Fragment key={step.path}>
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "flex items-center justify-center w-7 h-7 rounded-full text-white text-sm font-semibold transition-colors",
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
                  <span className="text-sm font-semibold text-gray-900">
                    {step.text}
                  </span>
                )}
              </div>

              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-12 h-0.5",
                    isCompleted ? "bg-[#a5b0c0]" : "bg-[#d1d5db]"
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepBreadcrumb;
