import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { formatWeekday, toDateKey } from "../../utils/calendarDate";
import type { MiniCalendarProps } from "./types";
import MiniCalendarHeader from "./components/MiniCalendarHeader/MiniCalendarHeader";
import MiniCalendarDay from "./components/MiniCalendarDay/MiniCalendarDay";

import styles from "./MiniCalendar.module.css";

const getMonthGridDates = (month: Date): Date[] => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const firstWeekdayOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const weeksCount = Math.ceil((firstWeekdayOffset + daysInMonth) / 7);
  const daysCount = weeksCount * 7;

  return Array.from({ length: daysCount }, (_, index) => {
    const date = new Date(year, monthIndex, 1 - firstWeekdayOffset + index);
    date.setHours(0, 0, 0, 0);
    return date;
  });
};

interface MiniCalendarWeekday {
  key: number;
  label: string;
}

const MiniCalendar = ({ selectedDate, bookingDates, onDateSelect }: MiniCalendarProps) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith("ru") ? "ru-RU" : "en-GB";
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1),
  );

  const monthDates = useMemo(() => getMonthGridDates(visibleMonth), [visibleMonth]);
  const selectedDateKey = toDateKey(selectedDate);
  const monthTitle = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(visibleMonth);

  const weekdays = useMemo<MiniCalendarWeekday[]>(() => {
    const monday = new Date(2026, 5, 1);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);

      return {
        key: index,
        label: formatWeekday(date, locale).replace(".", ""),
      };
    });
  }, [locale]);

  const handleMonthChange = (offset: number) => {
    setVisibleMonth((currentMonth) =>
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1),
    );
  };

  const handleDateSelect = (date: Date) => {
    onDateSelect(date);
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  return (
    <section className={styles.calendar} aria-label={t("calendar.miniCalendar.label")}>
      <MiniCalendarHeader
        title={monthTitle}
        previousMonthLabel={t("calendar.miniCalendar.previousMonth")}
        nextMonthLabel={t("calendar.miniCalendar.nextMonth")}
        onPreviousMonth={() => handleMonthChange(-1)}
        onNextMonth={() => handleMonthChange(1)}
      />

      <div className={styles.weekdays} aria-hidden="true">
        {weekdays.map((weekday) => (
          <span className={styles.weekday} key={weekday.key}>
            {weekday.label}
          </span>
        ))}
      </div>

      <div className={styles.daysGrid}>
        {monthDates.map((date) => {
          const dateKey = toDateKey(date);

          return (
            <MiniCalendarDay
              key={dateKey}
              date={date}
              isCurrentMonth={date.getMonth() === visibleMonth.getMonth()}
              isSelected={dateKey === selectedDateKey}
              isToday={dateKey === toDateKey(new Date())}
              bookingCount={bookingDates.get(dateKey) ?? 0}
              onSelect={handleDateSelect}
            />
          );
        })}
      </div>
    </section>
  );
};

export default MiniCalendar;
