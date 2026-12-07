import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import { useServices } from "../../app/providers/ServicesProvider";
import type { NewServiceInput } from "../../shared/types/service";
import ServiceCatalog from "./components/ServiceCatalog/ServiceCatalog";
import AddServiceModal from "./components/AddServiceModal/AddServiceModal";
import styles from "./ServicesPage.module.css";

const ServicesPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { services, isLoading, hasLoadError, addService } = useServices();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const openNewBooking = (serviceId?: string) => {
    navigate("/dashboard/calendar", {
      state: {
        openNewBooking: true,
        serviceId,
      },
    });
  };

  const handleAddService = async (service: NewServiceInput) => {
    await addService(service);
    setIsAddModalOpen(false);
  };

  return (
    <section className={styles.page} aria-label={t("servicesPage.title")}>
      {hasLoadError ? (
        <p className={styles.loadError} role="alert">
          {t("servicesPage.loadError")}
        </p>
      ) : isLoading ? (
        <p className={styles.loading} role="status">
          {t("servicesPage.loading")}
        </p>
      ) : (
        <ServiceCatalog
          services={services}
          onAdd={() => setIsAddModalOpen(true)}
          onBook={openNewBooking}
        />
      )}

      {isAddModalOpen && (
        <AddServiceModal
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddService}
        />
      )}
    </section>
  );
};

export default ServicesPage;
