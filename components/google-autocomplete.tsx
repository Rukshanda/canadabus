"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";

interface GoogleAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function GoogleAutocomplete({
  value,
  onChange,
  placeholder,
  className,
}: GoogleAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Poll until Google Maps API is loaded
    const interval = setInterval(() => {
      if ((window as any).google?.maps?.places) {
        setIsLoaded(true);
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isLoaded || !inputRef.current) return;

    const autocomplete = new (window as any).google.maps.places.Autocomplete(
      inputRef.current,
      {
        types: ["geocode"],
        componentRestrictions: { country: "ca" }, // adjust country
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      onChange(place?.formatted_address || "");
    });
  }, [isLoaded]);

  return (
    <Input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={className}
    />
  );
}

declare global {
  interface Window {
    google: any;
  }
}
