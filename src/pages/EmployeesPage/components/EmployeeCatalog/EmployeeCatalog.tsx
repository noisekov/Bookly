import { useTranslation } from "react-i18next";
import type { Employee } from "../../../../shared/types/employee";
import EmployeeCard from "../EmployeeCard/EmployeeCard";
import AddButton from "../../../../shared/ui/AddButton/AddButton";
import styles from "./EmployeeCatalog.module.css";

interface EmployeeCatalogProps {
  employees: Employee[];
  onAdd: () => void;
}

const EmployeeCatalog = ({ employees, onAdd }: EmployeeCatalogProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.catalog} aria-labelledby="employee-catalog-title">
      <header className={styles.header}>
        <h2 className={styles.title} id="employee-catalog-title">
          {t("teamPage.catalogTitle")}
        </h2>
        <AddButton onClick={onAdd}>{t("teamPage.add")}</AddButton>
      </header>

      {employees.length > 0 ? (
        <div className={styles.grid}>
          {employees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      ) : (
        <p className={styles.emptyState}>{t("teamPage.empty")}</p>
      )}
    </section>
  );
};

export default EmployeeCatalog;
