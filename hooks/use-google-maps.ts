import { useEffect, useState, useCallback } from 'react';

export function useGoogleMaps() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Check if already loaded
    if ((window as any).google?.maps?.places) {
      setIsLoaded(true);
      return;
    }

    // Use a more robust approach with window events
    const checkGoogleMaps = () => {
      if ((window as any).google?.maps?.places) {
        setIsLoaded(true);
        setError('');
        return true;
      }
      return false;
    };

    // Check immediately
    if (checkGoogleMaps()) return;

    // Fallback: poll with exponential backoff
    let attempts = 0;
    const maxAttempts = 100;
    let delay = 50;

    const attemptLoad = () => {
      if (checkGoogleMaps()) return;

      attempts++;
      if (attempts >= maxAttempts) {
        setError('Google Maps failed to load. Please refresh the page.');
        return;
      }

      setTimeout(attemptLoad, Math.min(delay, 500));
      delay *= 1.1;
    };

    attemptLoad();
  }, []);

  return { isLoaded, error };
}
