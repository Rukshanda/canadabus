export interface PriceBreakdown {
  basePrice: number;
  gratuity: number;
  gst: number;
  total: number;
}

/**
 * Calculate bus price with optional gratuity and GST rates.
 */
export function calculatePrice(
  hourlyRate: number,
  duration: number,
  gratuityRate: number = 0.15,
  gstRate: number = 0.05
): PriceBreakdown {
  const basePrice = hourlyRate * duration;
  const gratuity = basePrice * gratuityRate;
  const gst = basePrice * gstRate;

  return {
    basePrice,
    gratuity,
    gst,
    total: basePrice + gratuity + gst,
  };
}
