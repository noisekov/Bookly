export interface CalendarOverviewStats {
  bookingsCount: number;
  expectedRevenue: number;
  newClientsCount: number;
  teamOccupancy: number;
  employeesWorking: number;
}

export type CalendarStatKind = "bookings" | "revenue" | "clients" | "occupancy";
