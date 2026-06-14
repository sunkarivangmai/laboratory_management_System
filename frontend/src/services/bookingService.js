import api from "../api/axios";

export const getBookings = async () => {
  const response = await api.get(
    "/bookings/"
  );

  return response.data;
};

export const createBooking = async (
  data
) => {
  const response = await api.post(
    "/bookings/",
    data
  );

  return response.data;
};

export const updateBooking = async (
  id,
  data
) => {
  const response = await api.patch(
    `/bookings/${id}/`,
    data
  );

  return response.data;
};

export const deleteBooking = async (
  id
) => {
  await api.delete(
    `/bookings/${id}/`
  );
};