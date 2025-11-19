import { pgTable, serial, text, numeric, timestamp } from "drizzle-orm/pg-core";

export const bookings = pgTable("bookings_canda_bus", {
  id: serial("id").primaryKey(),
  pickup_location: text("pickup_location").notNull(),
  dropoff_location: text("dropoff_location").notNull(),
  duration: numeric("duration").notNull(),
  date: text("date").notNull(),
  selected_vehicle_name: text("selected_vehicle_name"),
  selected_vehicle_price: numeric("selected_vehicle_price"),
  selected_vehicle_image: text("selected_vehicle_image"),
  full_name: text("full_name"),
  email: text("email"),
  phone_number: text("phone_number"),
  trip_date: text("trip_date"),
  trip_time: text("trip_time"),
  notes: text("notes"),
  reservation_number: text("reservation_number").notNull(),
  booking_confirmed: text("booking_confirmed").default("pending"),
  payment_status: text("payment_status").default("pending"),
  created_at: timestamp("created_at").defaultNow(),
});
