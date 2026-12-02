import type { CalendarStatKind } from "../../types";

import styles from "./CalendarStatCard.module.css";

interface CalendarStatCardProps {
  kind: CalendarStatKind;
  label: string;
  value: string;
  description: string;
  progress?: number;
}

const CalendarStatIcon = ({ kind }: { kind: CalendarStatKind }) => {
  if (kind === "bookings") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="16" rx="2" />
        <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h3M8 16.5h3M14 13h2" />
      </svg>
    );
  }

  if (kind === "revenue") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <path d="M8 6V4h11a2 2 0 0 1 2 2v11M4 10h16" />
        <circle cx="15.5" cy="15" r="1.5" />
      </svg>
    );
  }

  if (kind === "clients") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 3.3a4 4 0 0 1 0 7.4M17 14.5h1a4 4 0 0 1 4 4V20" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
};

const CalendarStatCard = ({
  kind,
  label,
  value,
  description,
  progress,
}: CalendarStatCardProps) => {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.label}>{label}</h2>
        <span className={`${styles.icon} ${styles[kind]}`}>
          <CalendarStatIcon kind={kind} />
        </span>
      </div>

      <div className={styles.valueRow}>
        <strong className={styles.value}>{value}</strong>
        {typeof progress === "number" && (
          <span
            className={styles.progress}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label={label}
          >
            <span className={styles.progressValue} style={{ width: `${progress}%` }} />
          </span>
        )}
      </div>

      <p className={styles.description}>{description}</p>
    </article>
  );
};

export default CalendarStatCard;
