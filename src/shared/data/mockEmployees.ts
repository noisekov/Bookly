import type { Employee } from "../types/employee";

export const mockEmployees: Employee[] = [
  {
    id: "anna",
    name: "Анна Смирнова",
    role: "Стилист",
    initials: "АС",
    color: "violet",
    acceptsBookings: true,
    workingHours: { start: "09:00", end: "18:30" },
  },
  {
    id: "maria",
    name: "Мария Иванова",
    role: "Мастер маникюра",
    initials: "МИ",
    color: "orange",
    acceptsBookings: true,
    workingHours: { start: "09:00", end: "18:30" },
  },
  {
    id: "alexey",
    name: "Алексей Козлов",
    role: "Барбер",
    initials: "АК",
    color: "blue",
    acceptsBookings: true,
    workingHours: { start: "09:00", end: "18:30" },
  },
];
