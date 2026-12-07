import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import type { CalendarBooking, CalendarEmployee, CalendarService } from "../../types";
import { getServiceName } from "../../../../../shared/utils/getServiceName";
import styles from "./EditBookingModal.module.css";

interface EditBookingModalProps {
  isOpen: boolean;
  booking: CalendarBooking | null;
  employees: CalendarEmployee[];
  services: CalendarService[];
  onClose: () => void;
  onCancelBooking: (bookingId: string) => void;
  onReschedule: () => void;
}

const formatDate = (date: string) => {
  const [year, month, day] = date.split("-");
  return year && month && day ? `${day}.${month}.${year}` : date;
};

const formatPrice = (price: number, locale: string) =>
  `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(price)} ₽`;

const EditBookingModal = ({
  isOpen,
  booking,
  employees,
  services,
  onClose,
  onCancelBooking,
  onReschedule,
}: EditBookingModalProps) => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    if (!isOpen || !booking) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [booking, isOpen, onClose]);

  if (!isOpen || !booking) return null;

  const employee = employees.find((item) => item.id === booking.employeeId);
  const service = services.find((item) => item.id === booking.serviceId)
    ?? services.find((item) => getServiceName(item, t) === booking.serviceName)
    ?? services.find((item) => item.price === booking.price);
  const serviceName = service ? getServiceName(service, t) : booking.serviceName;
  const locale = i18n.resolvedLanguage || "ru";

  const modal = (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-details-title"
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label={t("bookingWizard.close", { defaultValue: "Close" })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className={styles.content}>
          <p className={styles.eyebrow}>{t("calendar.bookingDetails.eyebrow")}</p>
          <h1 className={styles.title} id="booking-details-title">
            {booking.clientName}
          </h1>
          <p className={styles.phone}>
            {booking.clientPhone || "—"}
          </p>

          <dl className={styles.details}>
            <div className={styles.row}>
              <dt>{t("bookingWizard.steps.service")}</dt>
              <dd>{serviceName}</dd>
            </div>
            <div className={styles.row}>
              <dt>{t("bookingWizard.steps.specialist")}</dt>
              <dd>{employee?.name ?? booking.employeeId}</dd>
            </div>
            <div className={styles.row}>
              <dt>{t("bookingWizard.visitDate")}</dt>
              <dd>{formatDate(booking.date)} · {booking.startTime}</dd>
            </div>
            <div className={styles.row}>
              <dt>{t("calendar.bookingDetails.price")}</dt>
              <dd>{formatPrice(booking.price, locale)}</dd>
            </div>
          </dl>

          <footer className={styles.actions}>
            <button
              className={styles.cancelButton}
              type="button"
              onClick={() => onCancelBooking(booking.id)}
            >
              {t("calendar.bookingDetails.cancelBooking")}
            </button>

            <button
              className={styles.rescheduleButton}
              type="button"
              onClick={onReschedule}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M6 2.5v3M14 2.5v3M3.5 7h13M4.5 4.5h11a1 1 0 0 1 1 1v11h-13v-11a1 1 0 0 1 1-1Z" />
                <path d="M7 10.5h2.5M7 13.5h2.5" />
              </svg>
              <span>{t("calendar.bookingDetails.reschedule")}</span>
            </button>
          </footer>
        </div>
      </section>
    </div>
  );

  return createPortal(modal, document.body);
};

export default EditBookingModal;
