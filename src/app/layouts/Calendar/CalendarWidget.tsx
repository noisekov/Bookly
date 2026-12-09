import { useEmployees } from "../../providers/EmployeesProvider";
import CalendarPage from "./CalendarPage";
import type { CalendarPageProps } from "./types";

/** Calendar and team management share one employee data source. */
const CalendarWidget = (props: CalendarPageProps) => {
  const { employees, isLoading } = useEmployees();

  return (
    <CalendarPage
      {...props}
      employees={props.employees ?? (isLoading ? undefined : employees)}
    />
  );
};

export default CalendarWidget;
