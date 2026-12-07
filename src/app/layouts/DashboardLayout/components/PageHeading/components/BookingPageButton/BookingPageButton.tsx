import { useTranslation } from "react-i18next";

import styles from "./BookingPageButton.module.css";

const BookingPageButton = () => {
  const { t } = useTranslation();

  return (
    <button className={styles.button} type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 4h6v6M20 4 10 14" />
        <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
      </svg>
      <span>{t("calendar.overview.bookingPage")}</span>
    </button>
  );
};

export default BookingPageButton;
