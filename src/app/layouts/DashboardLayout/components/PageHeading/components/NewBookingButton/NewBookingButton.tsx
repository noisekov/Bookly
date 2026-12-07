import { useTranslation } from "react-i18next";

import styles from "./NewBookingButton.module.css";

interface NewBookingButtonProps {
  onClick: () => void;
}

const NewBookingButton = ({ onClick }: NewBookingButtonProps) => {
  const { t } = useTranslation();

  return (
    <button className={styles.button} type="button" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <span>{t("calendar.overview.newBooking")}</span>
    </button>
  );
};

export default NewBookingButton;
