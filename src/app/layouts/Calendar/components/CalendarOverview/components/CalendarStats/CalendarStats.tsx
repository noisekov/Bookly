import { useTranslation } from "react-i18next";

import CalendarStatCard from "../CalendarStatCard/CalendarStatCard";
import type { CalendarOverviewStats } from "../../types";

import styles from "./CalendarStats.module.css";

interface CalendarStatsProps {
  stats: CalendarOverviewStats;
}

const CalendarStats = ({ stats }: CalendarStatsProps) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith("ru") ? "ru-RU" : "en-GB";
  const currencyFormatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  });

  return (
    <div className={styles.grid}>
      <CalendarStatCard
        kind="bookings"
        label={t("calendar.overview.stats.bookings")}
        value={String(stats.bookingsCount)}
        description={t("calendar.overview.stats.bookingsDescription")}
      />

      <CalendarStatCard
        kind="revenue"
        label={t("calendar.overview.stats.revenue")}
        value={currencyFormatter.format(stats.expectedRevenue)}
        description={t("calendar.overview.stats.revenueDescription")}
      />

      <CalendarStatCard
        kind="clients"
        label={t("calendar.overview.stats.clients")}
        value={String(stats.newClientsCount)}
        description={t("calendar.overview.stats.clientsDescription")}
      />

      <CalendarStatCard
        kind="occupancy"
        label={t("calendar.overview.stats.occupancy")}
        value={`${stats.teamOccupancy}%`}
        description={t("calendar.overview.stats.occupancyDescription", {
          count: stats.employeesWorking,
        })}
        progress={stats.teamOccupancy}
      />
    </div>
  );
};

export default CalendarStats;
