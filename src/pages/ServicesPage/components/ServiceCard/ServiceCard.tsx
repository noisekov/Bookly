import { useTranslation } from "react-i18next";

import type { Service } from "../../../../shared/types/service";
import { getServiceName } from "../../../../shared/utils/getServiceName";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  service: Service;
  onBook: () => void;
}

const ServiceCard = ({ service, onBook }: ServiceCardProps) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith("ru") ? "ru-RU" : "en-US";
  const price = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(service.price);

  return (
    <article className={styles.card}>
      <div className={styles.icon} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" />
          <path d="M8 3.5v5M15 9.5v5M10 15.5v5" />
        </svg>
      </div>

      <h3 className={styles.name}>{getServiceName(service, t)}</h3>

      <p className={styles.duration}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6v4.3l2.8 1.7" />
        </svg>
        <span>{service.durationMinutes} {t("servicesPage.minutes")}</span>
      </p>

      <p className={styles.price}>{price} {t("bookingWizard.currency")}</p>

      <button className={styles.bookButton} type="button" onClick={onBook}>
        <span>{t("servicesPage.bookClient")}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="m7 4 6 6-6 6" />
        </svg>
      </button>
    </article>
  );
};

export default ServiceCard;
