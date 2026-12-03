export interface MiniCalendarProps {
  selectedDate: Date;
  bookingDates: Map<string, number>;
  onDateSelect: (date: Date) => void;
}

export interface MiniCalendarDayProps {
  date: Date;
  isCurrentMonth: boolean;
  isSelected: boolean;
  isToday: boolean;
  bookingCount: number;
  onSelect: (date: Date) => void;
}
