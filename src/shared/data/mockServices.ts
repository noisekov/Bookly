import type { Service } from "../types/service";

export const mockServices: Service[] = [
  {
    id: "women-haircut",
    name: "Женская стрижка",
    nameKey: "bookingWizard.services.womenHaircut",
    durationMinutes: 90,
    price: 2500,
  },
  {
    id: "manicure",
    name: "Маникюр + покрытие",
    nameKey: "bookingWizard.services.manicure",
    durationMinutes: 90,
    price: 2200,
  },
  {
    id: "men-haircut",
    name: "Мужская стрижка",
    nameKey: "bookingWizard.services.menHaircut",
    durationMinutes: 60,
    price: 1500,
  },
  {
    id: "hair-coloring",
    name: "Окрашивание волос",
    nameKey: "bookingWizard.services.hairColoring",
    durationMinutes: 120,
    price: 5500,
  },
  {
    id: "hair-styling",
    name: "Укладка волос",
    nameKey: "bookingWizard.services.hairStyling",
    durationMinutes: 60,
    price: 1800,
  },
  {
    id: "beard-trim",
    name: "Оформление бороды",
    nameKey: "bookingWizard.services.beardTrim",
    durationMinutes: 60,
    price: 1000,
  },
  {
    id: "pedicure",
    name: "Педикюр",
    nameKey: "bookingWizard.services.pedicure",
    durationMinutes: 60,
    price: 2900,
  },
];
