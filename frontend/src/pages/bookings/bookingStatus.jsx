import {
  updateBooking
} from "../../services/bookingService";

const updateStatus =
async (
  bookingId,
  status
) => {

  await updateBooking(
    bookingId,
    { status }
  );

  alert(
    "Status Updated"
  );
};
const BookingStatus = ({ booking }) => {
  return (
    <>
      <button onClick={() => updateStatus(booking.id, "CONFIRMED")}>Confirm</button>
      <button onClick={() => updateStatus(booking.id, "PROCESSING")}>Processing</button>
      <button onClick={() => updateStatus(booking.id, "COMPLETED")}>Complete</button>
    </>
  );
};

export default BookingStatus;