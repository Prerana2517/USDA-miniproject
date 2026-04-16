import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Discover } from "./components/Discover";
import { WorkshopDetail } from "./components/WorkshopDetail";
import { Booking } from "./components/Booking";
import { BookingConfirmation } from "./components/BookingConfirmation";
import { UXProcess } from "./components/UXProcess";
import { MyBookings } from "./components/MyBookings";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "discover", Component: Discover },
      { path: "workshop/:id", Component: WorkshopDetail },
      { path: "booking/:id", Component: Booking },
      { path: "booking-confirmation", Component: BookingConfirmation },
      { path: "ux-process", Component: UXProcess },
      { path: "my-bookings", Component: MyBookings },
      { path: "*", Component: NotFound },
    ],
  },
]);
