import { useTranslation } from "react-i18next";
import { Outlet, useLocation } from "react-router";

import { ServicesProvider } from "../../app/providers/ServicesProvider";
import { EmployeesProvider } from "../../app/providers/EmployeesProvider";
import Sidebar from "../../app/layouts/DashboardLayout/components/Sidebar/Sidebar";
import Header from "../../app/layouts/DashboardLayout/components/Header";
import PageHeading from "../../app/layouts/DashboardLayout/components/PageHeading/PageHeading";
import styles from "./HomePage.module.css";

const DashboardLayout = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const isServicesPage = location.pathname.startsWith("/dashboard/services");
  const isTeamPage = location.pathname.startsWith("/dashboard/team");

  const pageTitle = isServicesPage
    ? t("servicesPage.title")
    : isTeamPage
      ? t("teamPage.title")
      : t("calendar.title");

  const pageEyebrow = isServicesPage
    ? t("servicesPage.eyebrow")
    : isTeamPage
      ? t("teamPage.eyebrow")
      : t("calendar.overview.eyebrow");

  const pageSubtitle = isServicesPage
    ? t("servicesPage.subtitle")
    : isTeamPage
      ? t("teamPage.subtitle")
      : t("calendar.overview.subtitle");

  return (
    <div className={styles.container}>
      <Sidebar />

      <div className={styles["main-wrapper"]}>
        <Header
          breadcrumbs={[
            {
              label: "Bloom",
              to: "/dashboard",
            },
            {
              label: pageTitle,
            },
          ]}
          user={{
            name: "Екатерина",
            initials: "EK",
          }}
          notificationsCount={1}
          onNotificationsClick={() => {
            alert("Открыть панель уведомлений");
          }}
          onUserMenuClick={() => {
            alert("Открыть меню пользователя");
          }}
        />

        <main className={styles.content}>
          <PageHeading
            eyebrow={pageEyebrow}
            title={pageTitle}
            subtitle={pageSubtitle}
            showAccentDot={!isServicesPage && !isTeamPage}
          />
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const HomePage = () => (
  <ServicesProvider>
    <EmployeesProvider>
      <DashboardLayout />
    </EmployeesProvider>
  </ServicesProvider>
);

export default HomePage;
