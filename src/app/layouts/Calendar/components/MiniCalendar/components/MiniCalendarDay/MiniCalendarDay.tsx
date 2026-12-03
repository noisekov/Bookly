import { useTranslation } from "react-i18next";
import { formatCalendarDate } from "../../../../utils/calendarDate";
import type { MiniCalendarDayProps } from "../../types";
import styles from "./MiniCalendarDay.module.css";

const MiniCalendarDay = ({
  date,
  isCurrentMonth,
  isSelected,
  isToday,
  bookingCount,
  onSelect,
}: MiniCalendarDayProps) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith("ru") ? "ru-RU" : "en-GB";
  const dateLabel = formatCalendarDate(date, locale);
  const classNames = [
    styles.day,
    !isCurrentMonth && styles.outsideMonth,
    isSelected && styles.selected,
    isToday && styles.today,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classNames}
      type="button"
      aria-label={t("calendar.miniCalendar.selectDate", {
        date: dateLabel,
        count: bookingCount,
      })}
      aria-pressed={isSelected}
      aria-current={isToday ? "date" : undefined}
      onClick={() => onSelect(date)}
    >
      <span className={styles.dayNumber}>{date.getDate()}</span>
      {bookingCount > 0 && (
        <span className={styles.bookingDot} aria-hidden="true" />
      )}
    </button>
  );
};

export default MiniCalendarDay;
