import { useTranslation } from "react-i18next";
import type { Service } from "../../../../shared/types/service";
import ServiceCard from "../ServiceCard/ServiceCard";
import AddButton from "../../../../shared/ui/AddButton/AddButton";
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
        <AddButton onClick={onAdd}>{t("servicesPage.add")}</AddButton>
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
