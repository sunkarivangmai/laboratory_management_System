import {
  useEffect,
  useState
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getBookings,
  deleteBooking
} from "../../services/bookingService";

const BookingList = () => {

  const [bookings,
    setBookings] =
    useState([]);

  useEffect(() => {

    loadBookings();

  }, []);

  const loadBookings =
  async () => {

    const data =
      await getBookings();

    setBookings(
      data.results || data
    );
  };

  const handleDelete =
  async (id) => {

    if (
      !window.confirm(
        "Delete Booking?"
      )
    )
      return;

    await deleteBooking(id);

    loadBookings();
  };

  return (

    <DashboardLayout>

      <h2>
        Bookings
      </h2>

      <table border="1">

        <thead>

          <tr>

            <th>ID</th>

            <th>Patient</th>

            <th>Date</th>

            <th>Status</th>

            <th>Total</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {bookings.map(
            (booking) => (

              <tr
                key={booking.id}
              >

                <td>
                  {booking.id}
                </td>

                <td>
                  {
                    booking.patient_name
                  }
                </td>

                <td>
                  {
                    booking.booking_date
                  }
                </td>

                <td>
                  {
                    booking.status
                  }
                </td>

                <td>
                  ₹
                  {
                    booking.total_amount
                  }
                </td>

                <td>

                  <button>
                    View
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(
                        booking.id
                      )
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

    </DashboardLayout>
  );
};

export default BookingList;