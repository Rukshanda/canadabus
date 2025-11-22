"use client";

import { useEffect, useRef } from "react";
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
  const autocompleteRef = useRef<any>(null);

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
          return;
        }

        // Validate location is in Canada
        const canadaPattern = /,\s*Canada$/i;
        if (!canadaPattern.test(place.formatted_address)) {
          return;
        }

        onChange(place.formatted_address);
      };

      autocomplete.addListener("place_changed", handlePlaceChange);

    } catch (err) {
      console.error("[v0] Google Autocomplete initialization error:", err);
      onError?.("Error initializing location search");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, onChange]);

  // Determine placeholder text based on loading state
  const placeholderText = !isLoaded && !error && !loadError
    ? "Loading location search..."
    : (placeholder || "Enter location in Canada");

  return (
    <div className="w-full">
      <Input
        ref={inputRef}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        placeholder={placeholderText}
        className={className}
        disabled={!isLoaded}
        error={error}
      />
    </div>
  );
}

declare global {
  interface Window {
    google: any;
  }
}
