import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import type { CalendarBooking, CalendarEmployee } from "../../types";
import {
  CALENDAR_END_HOUR,
  CALENDAR_START_HOUR,
  timeToMinutes,
  toDateKey,
} from "../../utils/calendarDate";
import CalendarStats from "./components/CalendarStats/CalendarStats";
import type { CalendarOverviewStats } from "./types";

import styles from "./CalendarOverview.module.css";

interface CalendarOverviewProps {
  date: Date;
  bookings: CalendarBooking[];
  employees: CalendarEmployee[];
}

const CalendarOverview = ({ date, bookings, employees }: CalendarOverviewProps) => {
  const { t } = useTranslation();
  const dateKey = toDateKey(date);

  const stats = useMemo<CalendarOverviewStats>(() => {
    const dayBookings = bookings.filter((booking) => booking.date === dateKey);
    const bookedMinutes = dayBookings.reduce(
      (total, booking) => total + Math.max(
        0,
        timeToMinutes(booking.endTime) - timeToMinutes(booking.startTime),
      ),
      0,
    );
    const workingMinutesPerEmployee = (CALENDAR_END_HOUR - CALENDAR_START_HOUR) * 60;
    const availableMinutes = employees.length * workingMinutesPerEmployee;
    const uniqueClients = new Set(
      dayBookings.map((booking) =>
        booking.clientPhone?.trim() || booking.clientName.trim().toLocaleLowerCase(),
      ),
    );

    return {
      bookingsCount: dayBookings.length,
      expectedRevenue: dayBookings.reduce((total, booking) => total + booking.price, 0),
      newClientsCount: uniqueClients.size,
      teamOccupancy: availableMinutes > 0
        ? Math.min(100, Math.round((bookedMinutes / availableMinutes) * 100))
        : 0,
      employeesWorking: employees.length,
    };
  }, [bookings, dateKey, employees.length]);

  return (
    <div className={styles.overview}>
      <CalendarStats stats={stats} />
    </div>
  );
};

export default CalendarOverview;
