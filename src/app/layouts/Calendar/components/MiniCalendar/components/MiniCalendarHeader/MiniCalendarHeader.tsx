import styles from "./MiniCalendarHeader.module.css";

interface MiniCalendarHeaderProps {
  title: string;
  previousMonthLabel: string;
  nextMonthLabel: string;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
}

const MiniCalendarHeader = ({
  title,
  previousMonthLabel,
  nextMonthLabel,
  onPreviousMonth,
  onNextMonth,
}: MiniCalendarHeaderProps) => {
  return (
    <header className={styles.header}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.navigation}>
        <button
          className={styles.navigationButton}
          type="button"
          aria-label={previousMonthLabel}
          onClick={onPreviousMonth}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m12.5 4.5-5.5 5.5 5.5 5.5" />
          </svg>
        </button>

        <button
          className={styles.navigationButton}
          type="button"
          aria-label={nextMonthLabel}
          onClick={onNextMonth}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default MiniCalendarHeader;
