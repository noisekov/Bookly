import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useEmployees } from "../../app/providers/EmployeesProvider";
import type { NewEmployeeInput } from "../../shared/types/employee";
import EmployeeCatalog from "./components/EmployeeCatalog/EmployeeCatalog";
import AddEmployeeModal from "./components/AddEmployeeModal/AddEmployeeModal";
import styles from "./EmployeesPage.module.css";

const EmployeesPage = () => {
  const { t } = useTranslation();
  const { employees, isLoading, hasLoadError, addEmployee } = useEmployees();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddEmployee = async (employee: NewEmployeeInput) => {
    await addEmployee(employee);
    setIsAddModalOpen(false);
  };

  return (
    <section className={styles.page} aria-label={t("teamPage.title")}>
      {hasLoadError ? (
        <p className={styles.message} role="alert">{t("teamPage.loadError")}</p>
      ) : isLoading ? (
        <p className={styles.message} role="status">{t("teamPage.loading")}</p>
      ) : (
        <EmployeeCatalog
          employees={employees}
          onAdd={() => setIsAddModalOpen(true)}
        />
      )}

      {isAddModalOpen && (
        <AddEmployeeModal
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddEmployee}
        />
      )}
    </section>
  );
};

export default EmployeesPage;
