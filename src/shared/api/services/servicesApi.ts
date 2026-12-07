import type { NewServiceInput, Service } from "../../types/service";

/**
 * Contract for the services data source.
 * The mock implementation can later be replaced with HTTP requests without
 * changing the provider or page components.
 */
export interface ServicesApi {
  getAll(): Promise<Service[]>;
  create(input: NewServiceInput): Promise<Service>;
}
