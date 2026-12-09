import { mockEmployees } from "../../data/mockEmployees";
import type { Employee, EmployeeColor, NewEmployeeInput } from "../../types/employee";
import type { EmployeesApi } from "./employeesApi";

// In-memory mock repository. Reloading the app restores the initial fixtures.
let employeeRecords: Employee[] = mockEmployees.map((employee) => ({
  ...employee,
  workingHours: { ...employee.workingHours },
}));
let nextEmployeeNumber = 1;

const cloneEmployees = (employees: Employee[]): Employee[] =>
  employees.map((employee) => ({
    ...employee,
    workingHours: { ...employee.workingHours },
  }));

const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0]?.toLocaleUpperCase() ?? "")
    .join("");

const colors: EmployeeColor[] = ["violet", "orange", "blue"];

export const mockEmployeesApi: EmployeesApi = {
  async getAll() {
    await Promise.resolve();
    return cloneEmployees(employeeRecords);
  },

  async create(input: NewEmployeeInput) {
    await Promise.resolve();

    const employee: Employee = {
      id: `employee-${Date.now()}-${nextEmployeeNumber++}`,
      name: input.name.trim(),
      role: input.role.trim(),
      initials: getInitials(input.name),
      color: colors[employeeRecords.length % colors.length],
      acceptsBookings: true,
      workingHours: { start: "09:00", end: "19:00" },
    };

    employeeRecords = [...employeeRecords, employee];
    return { ...employee, workingHours: { ...employee.workingHours } };
  },
};
