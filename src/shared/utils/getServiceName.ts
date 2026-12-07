import type { TFunction } from "i18next";
import type { Service } from "../types/service";

export const getServiceName = (service: Service, t: TFunction): string => {
  if (!service.nameKey) return service.name;

  return t(service.nameKey, { defaultValue: service.name });
};
