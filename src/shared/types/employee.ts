export type EmployeeColor = "violet" | "orange" | "blue";

export interface Employee {
  id: string;
  name: string;
  role: string;
  initials: string;
  color: EmployeeColor;
  acceptsBookings: boolean;
  workingHours: {
    start: string;
    end: string;
  };
}

export type NewEmployeeInput = Pick<Employee, "name" | "role">;
