export interface Service {
  id: string;
  name: string;
  nameKey?: string;
  durationMinutes: number;
  price: number;
}

export type NewServiceInput = Pick<Service, "name" | "durationMinutes" | "price">;
