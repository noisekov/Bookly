import { useNavigate } from "react-router";

import BookingPageButton from "../BookingPageButton/BookingPageButton";
import NewBookingButton from "../NewBookingButton/NewBookingButton";
import styles from "./PageActions.module.css";

const PageActions = () => {
  const navigate = useNavigate();

  const handleNewBooking = () => {
    navigate("/dashboard/calendar", {
      state: { openNewBooking: true },
    });
  };

  return (
    <div className={styles.actions}>
      <BookingPageButton />
      <NewBookingButton onClick={handleNewBooking} />
    </div>
  );
};

export default PageActions;
