import { useTranslation } from "react-i18next";

import styles from "./CalendarHeading.module.css";

const CalendarHeading = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.heading}>
      <p className={styles.eyebrow}>{t("calendar.overview.eyebrow")}</p>

      <h1 className={styles.title} id="calendar-overview-title">
        {t("calendar.title")}
        <span className={styles.titleDot} aria-hidden="true" />
      </h1>

      <p className={styles.subtitle}>{t("calendar.overview.subtitle")}</p>
    </div>
  );
};

export default CalendarHeading;
