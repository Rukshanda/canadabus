import { z } from "zod";

export const BusRateSchema = z.object({
  title: z.string(),
  passengers: z.number(),
  hourlyRate: z.number(),
});

export type BusRate = z.infer<typeof BusRateSchema>;

export const BUS_RATES: BusRate[] = [
  { title: "Party Bus", passengers: 20, hourlyRate: 360 },
  { title: "Party Bus", passengers: 25, hourlyRate: 450 },
  { title: "Shuttle Bus", passengers: 30, hourlyRate: 288.75 },
  { title: "Party Bus", passengers: 35, hourlyRate: 600 },
];

export function getBusRate(title: string, passengers: number): BusRate | undefined {
  return BUS_RATES.find(
    (b) => b.title === title && b.passengers === passengers
  );
}
