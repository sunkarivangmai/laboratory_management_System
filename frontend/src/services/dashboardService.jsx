import api from "../api/axios";

export const getAdminDashboard = async () => {

  const response = await api.get(
    "/dashboard/admin/"
  );

  return response.data;
};

export const getBookingAnalytics = async () => {

  const response = await api.get(
    "/dashboard/bookings/"
  );

  return response.data;
};