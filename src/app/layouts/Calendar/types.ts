import type { Employee, EmployeeColor } from "../../../shared/types/employee";
import type { Service } from "../../../shared/types/service";

export type CalendarViewMode = "day" | "week";
export type BookingStatus = "confirmed" | "pending";
export type BookingColor = EmployeeColor;
export type CalendarEmployee = Employee;

export interface CalendarBooking {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  clientName: string;
  clientPhone?: string;
  serviceName: string;
  serviceId?: string;
  employeeId: string;
  status: BookingStatus;
  color: BookingColor;
  price: number;
}

export interface CalendarSlotSelection {
  date: string;
  time: string;
  employeeId?: string;
}

export interface CalendarPageProps {
  employees?: CalendarEmployee[];
  bookings?: CalendarBooking[];
  initialDate?: Date;
}

export type CalendarService = Service;
