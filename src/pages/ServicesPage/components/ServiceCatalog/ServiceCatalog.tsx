import { useTranslation } from "react-i18next";
import type { Service } from "../../../../shared/types/service";
import ServiceCard from "../ServiceCard/ServiceCard";
import styles from "./ServiceCatalog.module.css";

interface ServiceCatalogProps {
  services: Service[];
  onAdd: () => void;
  onBook: (serviceId: string) => void;
}

const ServiceCatalog = ({ services, onAdd, onBook }: ServiceCatalogProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.catalog} aria-labelledby="service-catalog-title">
      <div className={styles.header}>
        <h2 className={styles.title} id="service-catalog-title">
          {t("servicesPage.catalogTitle")}
        </h2>
        <button className={styles.addButton} type="button" onClick={onAdd}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>{t("servicesPage.add")}</span>
        </button>
      </div>

      {services.length > 0 ? (
        <div className={styles.grid}>
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={() => onBook(service.id)}
            />
          ))}
        </div>
      ) : (
        <p className={styles.emptyState}>{t("servicesPage.empty")}</p>
      )}
    </section>
  );
};

export default ServiceCatalog;
