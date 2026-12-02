import { useMemo } from "react";

import type { CalendarBooking, CalendarEmployee } from "../../types";
import { CALENDAR_END_HOUR, CALENDAR_START_HOUR, timeToMinutes, toDateKey } from "../../utils/calendarDate";
import CalendarHeading from "./components/CalendarHeading/CalendarHeading";
import BookingPageButton from "./components/BookingPageButton/BookingPageButton";
import NewBookingButton from "./components/NewBookingButton/NewBookingButton";
import CalendarStats from "./components/CalendarStats/CalendarStats";
import type { CalendarOverviewStats } from "./types";

import styles from "./CalendarOverview.module.css";

interface CalendarOverviewProps {
  date: Date;
  bookings: CalendarBooking[];
  employees: CalendarEmployee[];
  onCreateBooking: () => void;
}

const CalendarOverview = ({
  date,
  bookings,
  employees,
  onCreateBooking,
}: CalendarOverviewProps) => {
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
    <section className={styles.overview} aria-labelledby="calendar-overview-title">
      <div className={styles.headingRow}>
        <CalendarHeading />

        <div className={styles.actions}>
          <BookingPageButton />
          <NewBookingButton onClick={onCreateBooking} />
        </div>
      </div>

      <CalendarStats stats={stats} />
    </section>
  );
};

export default CalendarOverview;
