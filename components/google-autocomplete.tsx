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
}

export default function GoogleAutocomplete({
  value,
  onChange,
  placeholder,
  className,
  onError,
}: GoogleAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { isLoaded, error: loadError } = useGoogleMaps();
  const [error, setError] = useState<string>("");
  const autocompleteRef = useRef<any>(null);

  const handleError = (errorMsg: string) => {
    setError(errorMsg);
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

        setError("");
        onChange(place.formatted_address);
      };

      autocomplete.addListener("place_changed", handlePlaceChange);

      // Clear error on user input
      const handleInput = () => setError("");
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
  }, [isLoaded, onChange]);

  return (
    <div className="w-full">
      <Input
        ref={inputRef}
        value={value}
        onChange={(e) => {
          setError("");
          onChange(e.target.value);
        }}
        placeholder={placeholder || "Enter location in Canada"}
        className={className}
        disabled={!isLoaded}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {loadError && <p className="text-red-500 text-xs mt-1">{loadError}</p>}
      {!isLoaded && !error && !loadError && (
        <p className="text-gray-500 text-xs mt-1">Loading location search...</p>
      )}
    </div>
  );
}

declare global {
  interface Window {
    google: any;
  }
}
