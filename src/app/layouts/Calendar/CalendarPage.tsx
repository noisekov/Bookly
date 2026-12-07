import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import type {
  CalendarBooking,
  CalendarPageProps,
  CalendarSlotSelection,
  CalendarViewMode,
} from "./types";
import { mockBookings, mockEmployees } from "./data/mockCalendarData";
import { useServices } from "../../providers/ServicesProvider";
import { getServiceName } from "../../../shared/utils/getServiceName";
import CalendarOverview from "./components/CalendarOverview/CalendarOverview";
import MiniCalendar from "./components/MiniCalendar/MiniCalendar";
import CalendarToolbar from "./components/CalendarToolbar/CalendarToolbar";
import DayView from "./components/DayView/DayView";
import WeekView from "./components/WeekView/WeekView";
import CreateBookingModal, {
  type BookingRequestData,
} from "./components/CreateBookingModal/CreateBookingModal";
import EditBookingModal from "./components/EditBookingModal/EditBookingModal";
import {
  addMinutesToTime,
  isBookingTimeAvailable,
} from "./utils/bookingAvailability";
import { toDateKey } from "./utils/calendarDate";
import styles from "./CalendarPage.module.css";

type CalendarModalState =
  | {
      type: "create";
      slot: CalendarSlotSelection | null;
      initialDate: string;
      initialServiceId?: string;
      bookingToReschedule?: CalendarBooking;
    }
  | { type: "details"; booking: CalendarBooking }
  | null;

const DEMO_INITIAL_DATE = new Date(2026, 5, 22);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const CalendarPage = ({
  employees = mockEmployees,
  bookings = mockBookings,
  initialDate = DEMO_INITIAL_DATE,
}: CalendarPageProps) => {
  const { t } = useTranslation();
  const { services } = useServices();
  const location = useLocation();
  const navigate = useNavigate();
  const [date, setDate] = useState(() => new Date(initialDate));
  const [viewMode, setViewMode] = useState<CalendarViewMode>("day");
  const [calendarBookings, setCalendarBookings] = useState<CalendarBooking[]>(bookings);
  const [selectedEmployeeIds, setSelectedEmployeeIds] = useState<string[]>(() =>
    employees.map((employee) => employee.id),
  );
  const [modal, setModal] = useState<CalendarModalState>(null);

  useEffect(() => {
    const routeState = location.state;
    if (!isRecord(routeState) || routeState.openNewBooking !== true) return;

    setModal({
      type: "create",
      slot: null,
      initialDate: toDateKey(date),
      initialServiceId: typeof routeState.serviceId === "string" ? routeState.serviceId : undefined,
    });

    navigate(location.pathname, { replace: true, state: null });
  }, [date, location.key, location.pathname, location.state, navigate]);

  const bookingDates = useMemo(() => {
    const dates = new Map<string, number>();

    calendarBookings.forEach((booking) => {
      dates.set(booking.date, (dates.get(booking.date) ?? 0) + 1);
    });

    return dates;
  }, [calendarBookings]);

  const visibleEmployees = employees.filter((employee) =>
    selectedEmployeeIds.includes(employee.id),
  );
  const visibleBookings = calendarBookings.filter((booking) =>
    selectedEmployeeIds.includes(booking.employeeId),
  );
  const bookingToReschedule = modal?.type === "create"
    ? modal.bookingToReschedule
    : undefined;

  const handleToggleEmployee = (employeeId: string) => {
    setSelectedEmployeeIds((current) =>
      current.includes(employeeId)
        ? current.filter((id) => id !== employeeId)
        : [...current, employeeId],
    );
  };

  const handleSelectAllEmployees = () => {
    setSelectedEmployeeIds(employees.map((employee) => employee.id));
  };

  const handleSlotClick = (slot: CalendarSlotSelection) => {
    setModal({ type: "create", slot, initialDate: slot.date });
  };

  const handleBookingClick = (booking: CalendarBooking) => {
    setModal({ type: "details", booking });
  };

  const handleCancelBooking = (bookingId: string) => {
    setCalendarBookings((currentBookings) =>
      currentBookings.filter((booking) => booking.id !== bookingId),
    );
    setModal(null);
  };

  const getAvailableEmployee = (
    request: BookingRequestData,
    ignoredBookingId?: string,
  ) => {
    const bookingsForAvailability = calendarBookings.filter(
      (booking) => booking.id !== ignoredBookingId,
    );
    const candidates = request.specialist
      ? [request.specialist]
      : employees;

    return candidates.find((employee) => isBookingTimeAvailable({
      date: request.date,
      time: request.time,
      durationMinutes: request.service.durationMinutes,
      specialistId: employee.id,
      employees,
      bookings: bookingsForAvailability,
    })) ?? null;
  };

  const handleBookingComplete = (request: BookingRequestData): boolean => {
    const assignedEmployee = getAvailableEmployee(request);
    if (!assignedEmployee) return false;

    const newBooking: CalendarBooking = {
      id: `booking-${Date.now()}`,
      date: request.date,
      startTime: request.time,
      endTime: addMinutesToTime(request.time, request.service.durationMinutes),
      clientName: request.name,
      clientPhone: request.phone,
      serviceName: getServiceName(request.service, t),
      serviceId: request.service.id,
      employeeId: assignedEmployee.id,
      status: "confirmed",
      color: assignedEmployee.color,
      price: request.service.price,
    };

    setCalendarBookings((currentBookings) => [...currentBookings, newBooking]);
    return true;
  };

  const handleBookingRescheduled = (
    bookingId: string,
    request: BookingRequestData,
  ): boolean => {
    const existingBooking = calendarBookings.find((booking) => booking.id === bookingId);
    if (!existingBooking) return false;

    const assignedEmployee = getAvailableEmployee(request, bookingId);
    if (!assignedEmployee) return false;

    setCalendarBookings((currentBookings) =>
      currentBookings.map((booking) => {
        if (booking.id !== bookingId) return booking;

        return {
          ...booking,
          date: request.date,
          startTime: request.time,
          endTime: addMinutesToTime(request.time, request.service.durationMinutes),
          clientName: request.name,
          clientPhone: request.phone,
          serviceName: getServiceName(request.service, t),
          serviceId: request.service.id,
          employeeId: assignedEmployee.id,
          color: assignedEmployee.color,
          price: request.service.price,
        };
      }),
    );

    const [year, month, day] = request.date.split("-").map(Number);
    setDate(new Date(year, month - 1, day));

    return true;
  };

  const handleCloseModal = useCallback(() => setModal(null), []);

  return (
    <div className={styles.page}>
      <CalendarOverview
        date={date}
        bookings={calendarBookings}
        employees={employees}
      />

      <div className={styles.calendarLayout}>
        <section
          className={styles.calendar}
          aria-label={t("calendar.title", { defaultValue: "Calendar" })}
        >
          <CalendarToolbar
            date={date}
            viewMode={viewMode}
            employees={employees}
            selectedEmployeeIds={selectedEmployeeIds}
            onDateChange={setDate}
            onToday={() => setDate(new Date())}
            onViewModeChange={setViewMode}
            onToggleEmployee={handleToggleEmployee}
            onSelectAllEmployees={handleSelectAllEmployees}
          />

          {viewMode === "day" ? (
            <DayView
              date={date}
              employees={visibleEmployees}
              bookings={visibleBookings}
              onSlotClick={handleSlotClick}
              onBookingClick={handleBookingClick}
            />
          ) : (
            <WeekView
              date={date}
              bookings={visibleBookings}
              onSlotClick={handleSlotClick}
              onBookingClick={handleBookingClick}
            />
          )}

          <footer className={styles.footer}>
            <span>
              {t("calendar.emptySlotHint", {
                defaultValue: "Click an empty time slot to create a booking",
              })}
            </span>
            <span>
              {t("calendar.timezone", { defaultValue: "Europe/Amsterdam" })}
            </span>
          </footer>
        </section>

        <aside
          className={styles.widgetColumn}
          aria-label={t("calendar.widgetsLabel", { defaultValue: "Calendar widgets" })}
        >
          <MiniCalendar
            key={toDateKey(date)}
            selectedDate={date}
            bookingDates={bookingDates}
            onDateSelect={setDate}
          />
        </aside>
      </div>

      {modal?.type === "create" && (
        <CreateBookingModal
          key={bookingToReschedule ? `reschedule-${bookingToReschedule.id}` : `new-booking-${modal.initialServiceId ?? "default"}` }
          initialSlot={modal.slot}
          initialDate={modal.initialDate}
          initialServiceId={modal.initialServiceId}
          initialBooking={bookingToReschedule}
          services={services}
          onClose={handleCloseModal}
          employees={employees}
          bookings={calendarBookings}
          onBookingComplete={(request) =>
            bookingToReschedule
              ? handleBookingRescheduled(bookingToReschedule.id, request)
              : handleBookingComplete(request)
          }
        />
      )}

      {modal?.type === "details" && (
        <EditBookingModal
          isOpen
          booking={modal.booking}
          employees={employees}
          services={services}
          onClose={handleCloseModal}
          onCancelBooking={handleCancelBooking}
          onReschedule={() =>
            setModal({
              type: "create",
              slot: null,
              initialDate: modal.booking.date,
              bookingToReschedule: modal.booking,
            })
          }
        />
      )}
    </div>
  );
};

export default CalendarPage;
