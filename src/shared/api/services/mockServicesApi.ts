import { mockServices } from "../../data/mockServices";
import type { NewServiceInput, Service } from "../../types/service";
import type { ServicesApi } from "./servicesApi";

// The mock repository lives only in memory. A full page reload restores the
// original fixtures, just like restarting a local mock backend.
let serviceRecords: Service[] = mockServices.map((service) => ({ ...service }));
let nextServiceNumber = 1;

const cloneServices = (services: Service[]): Service[] =>
  services.map((service) => ({ ...service }));

export const mockServicesApi: ServicesApi = {
  async getAll() {
    await Promise.resolve();
    return cloneServices(serviceRecords);
  },

  async create(input: NewServiceInput) {
    await Promise.resolve();

    const service: Service = {
      id: `service-custom-${Date.now()}-${nextServiceNumber++}`,
      name: input.name.trim(),
      price: input.price,
      durationMinutes: input.durationMinutes,
    };

    serviceRecords = [...serviceRecords, service];

    return { ...service };
  },
};
