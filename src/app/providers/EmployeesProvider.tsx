import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { mockEmployeesApi } from "../../shared/api/employees/mockEmployeesApi";
import type { EmployeesApi } from "../../shared/api/employees/employeesApi";
import type { Employee, NewEmployeeInput } from "../../shared/types/employee";

interface EmployeesContextValue {
  employees: Employee[];
  isLoading: boolean;
  hasLoadError: boolean;
  addEmployee: (input: NewEmployeeInput) => Promise<void>;
}

const EmployeesContext = createContext<EmployeesContextValue | null>(null);

interface EmployeesProviderProps {
  children: ReactNode;
  api?: EmployeesApi;
}

export const EmployeesProvider = ({
  children,
  api = mockEmployeesApi,
}: EmployeesProviderProps) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    let isActive = true;

    api.getAll()
      .then((result) => {
        if (!isActive) return;
        setEmployees(result);
        setIsLoading(false);
      })
      .catch(() => {
        if (!isActive) return;
        setHasLoadError(true);
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [api]);

  const addEmployee = useCallback(async (input: NewEmployeeInput) => {
    const employee = await api.create(input);
    setEmployees((currentEmployees) => [...currentEmployees, employee]);
  }, [api]);

  return (
    <EmployeesContext.Provider
      value={{ employees, isLoading, hasLoadError, addEmployee }}
    >
      {children}
    </EmployeesContext.Provider>
  );
};

export const useEmployees = (): EmployeesContextValue => {
  const context = useContext(EmployeesContext);

  if (!context) {
    throw new Error("useEmployees must be used within EmployeesProvider");
  }

  return context;
};
