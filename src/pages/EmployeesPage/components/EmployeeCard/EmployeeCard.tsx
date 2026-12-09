import { useTranslation } from "react-i18next";
import type { Employee } from "../../../../shared/types/employee";
import styles from "./EmployeeCard.module.css";

interface EmployeeCardProps {
  employee: Employee;
}

const colorClass = {
  violet: styles.violet,
  orange: styles.orange,
  blue: styles.blue,
} as const;

const EmployeeCard = ({ employee }: EmployeeCardProps) => {
  const { t } = useTranslation();

  return (
    <article className={styles.card}>
      <div className={styles.avatarOuter} aria-hidden="true">
        <span className={`${styles.avatar} ${colorClass[employee.color]}`}>
          {employee.initials}
        </span>
      </div>

      <h3 className={styles.name}>{employee.name}</h3>
      <p className={styles.role}>{employee.role}</p>

      {employee.acceptsBookings && (
        <span className={styles.status}>{t("teamPage.acceptsBookings")}</span>
      )}

      <div className={styles.footer}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6v4.3l2.8 1.7" />
        </svg>
        <span>{employee.workingHours.start} – {employee.workingHours.end}</span>
      </div>
    </article>
  );
};

export default EmployeeCard;
