import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { mockServicesApi } from "../../shared/api/services/mockServicesApi";
import type { ServicesApi } from "../../shared/api/services/servicesApi";
import type { NewServiceInput, Service } from "../../shared/types/service";

interface ServicesContextValue {
  services: Service[];
  isLoading: boolean;
  hasLoadError: boolean;
  addService: (input: NewServiceInput) => Promise<void>;
}

const ServicesContext = createContext<ServicesContextValue | null>(null);

interface ServicesProviderProps {
  children: ReactNode;
  api?: ServicesApi;
}

export const ServicesProvider = ({
  children,
  api = mockServicesApi,
}: ServicesProviderProps) => {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    let isActive = true;

    api.getAll()
      .then((result) => {
        if (!isActive) return;

        setServices(result);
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

  const addService = useCallback(async (input: NewServiceInput) => {
    const service = await api.create(input);
    setServices((currentServices) => [...currentServices, service]);
  }, [api]);

  return (
    <ServicesContext.Provider
      value={{ services, isLoading, hasLoadError, addService }}
    >
      {children}
    </ServicesContext.Provider>
  );
};

export const useServices = (): ServicesContextValue => {
  const context = useContext(ServicesContext);

  if (!context) {
    throw new Error("useServices must be used within ServicesProvider");
  }

  return context;
};
