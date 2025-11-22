"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { useGoogleMaps } from "@/hooks/use-google-maps";

interface GoogleAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  onError?: (error: string) => void;
  error?: string;
}

export default function GoogleAutocomplete({
  value,
  onChange,
  placeholder,
  className,
  onError,
  error,
}: GoogleAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { isLoaded, error: loadError } = useGoogleMaps();
  const [localError, setLocalError] = useState<string>("");
  const autocompleteRef = useRef<any>(null);
  
  // Use prop error (from validation) if provided, otherwise use local error
  const displayError = error || localError;

  const handleError = (errorMsg: string) => {
    setLocalError(errorMsg);
    onError?.(errorMsg);
  };

  // Initialize autocomplete when Google Maps is loaded
  useEffect(() => {
    if (!isLoaded || !inputRef.current || autocompleteRef.current) return;

    try {
      const autocomplete = new (window as any).google.maps.places.Autocomplete(
        inputRef.current,
        {
          types: ["geocode", "establishment"],
          componentRestrictions: { country: "ca" },
          fields: ["formatted_address", "geometry", "name"],
        }
      );

      autocompleteRef.current = autocomplete;

      const handlePlaceChange = () => {
        const place = autocomplete.getPlace();

        if (!place?.formatted_address) {
          handleError("Please select a valid location in Canada");
          return;
        }

        // Validate location is in Canada
        const canadaPattern = /,\s*Canada$/i;
        if (!canadaPattern.test(place.formatted_address)) {
          handleError("Please select a location within Canada");
          return;
        }

        setLocalError("");
        onChange(place.formatted_address);
      };

      autocomplete.addListener("place_changed", handlePlaceChange);

      // Clear local error on user input (but keep validation error if present)
      const handleInput = () => {
        if (!error) {
          setLocalError("");
        }
      };
      inputRef.current.addEventListener("input", handleInput);

      return () => {
        if (inputRef.current) {
          inputRef.current.removeEventListener("input", handleInput);
        }
      };
    } catch (err) {
      handleError("Error initializing location search");
      console.error("[v0] Google Autocomplete initialization error:", err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, onChange]);

  // Determine placeholder text based on loading state
  const placeholderText = !isLoaded && !displayError && !loadError
    ? "Loading location search..."
    : (placeholder || "Enter location in Canada");

  return (
    <div className="w-full">
      <Input
        ref={inputRef}
        value={value}
        onChange={(e) => {
          if (!error) {
            setLocalError("");
          }
          onChange(e.target.value);
        }}
        placeholder={placeholderText}
        className={className}
        disabled={!isLoaded}
        error={displayError}
      />
    </div>
  );
}

declare global {
  interface Window {
    google: any;
  }
}
