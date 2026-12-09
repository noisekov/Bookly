import type { Employee, NewEmployeeInput } from "../../types/employee";

/** Data-source contract. Replace the mock implementation with HTTP requests later. */
export interface EmployeesApi {
  getAll(): Promise<Employee[]>;
  create(input: NewEmployeeInput): Promise<Employee>;
}
