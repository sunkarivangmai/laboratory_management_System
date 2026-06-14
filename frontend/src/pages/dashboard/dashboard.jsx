import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import DashboardCard from "../../components/DashboardCard";

import BookingChart from "../../components/BookingChart";
import Loader from "../../components/Loader";
import {
  getAdminDashboard,
  getBookingAnalytics,
} from "../../services/dashboardService";

const Dashboard = () => {

  const [stats, setStats] =
    useState(null);

  const [analytics, setAnalytics] =
    useState(null);

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      const dashboardData =
        await getAdminDashboard();

      const analyticsData =
        await getBookingAnalytics();

      setStats(
        dashboardData
      );

      setAnalytics(
        analyticsData
      );

    } catch (error) {

      console.log(error);
    }
  };

  if (!stats) return <Loader />;

  return (

    <DashboardLayout>

      <h1>
        Admin Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >

        <DashboardCard
          title="Patients"
          value={stats.total_patients}
        />

        <DashboardCard
          title="Bookings"
          value={stats.total_bookings}
        />

        <DashboardCard
          title="Reports"
          value={stats.total_reports}
        />

        <DashboardCard
          title="Revenue"
          value={`₹${stats.total_revenue}`}
        />

      </div>

      <br />

      {analytics && (
        <BookingChart
          analytics={analytics}
        />
      )}

    </DashboardLayout>
  );
};

export default Dashboard;