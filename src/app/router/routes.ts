import { createElement } from "react";
import { createBrowserRouter, Navigate } from "react-router";

import LoginPage from "../../pages/LoginPage/LoginPage";
import HomePage from "../../pages/HomePage/HomePage";
import ServicesPage from "../../pages/ServicesPage/ServicesPage";
import EmployeesPage from "../../pages/EmployeesPage/EmployeesPage";
import CalendarWidget from "../layouts/Calendar";

export const router = createBrowserRouter([
  {
    path: "/",
    element: createElement(Navigate, { to: "/dashboard/calendar", replace: true }),
  },
  {
    path: "/dashboard",
    Component: HomePage,
    children: [
      {
        index: true,
        element: createElement(Navigate, { to: "calendar", replace: true }),
      },
      {
        path: "calendar",
        Component: CalendarWidget,
      },
      {
        path: "services",
        Component: ServicesPage,
      },
      {
        path: "team",
        Component: EmployeesPage,
      },
    ],
  },
  {
    path: "/login",
    Component: LoginPage,
  },
]);
