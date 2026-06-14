import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/dashboard";

import PatientList from "../pages/patients/PatientList";
import PatientForm from "../pages/patients/PatientsForm";

import BookingList from "../pages/bookings/bookingList";
import BookingForm from "../pages/bookings/bookingForm";

import TestList from "../pages/tests/testList";
import TestForm from "../pages/tests/testForm";

import SampleList from "../pages/sample/sampleList";

import ReportList from "../pages/reports/reportList";
import CreateReport from "../pages/reports/createReport";

import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Patients */}
      <Route
        path="/patients"
        element={
          <ProtectedRoute>
            <PatientList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patients/add"
        element={
          <ProtectedRoute>
            <PatientForm />
          </ProtectedRoute>
        }
      />

      {/* Tests */}
      <Route
        path="/tests"
        element={
          <ProtectedRoute>
            <TestList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tests/add"
        element={
          <ProtectedRoute>
            <TestForm />
          </ProtectedRoute>
        }
      />

      {/* Bookings */}
      <Route
        path="/bookings"
        element={
          <ProtectedRoute>
            <BookingList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/bookings/add"
        element={
          <ProtectedRoute>
            <BookingForm />
          </ProtectedRoute>
        }
      />

      {/* Samples */}
      <Route
        path="/samples"
        element={
          <ProtectedRoute>
            <SampleList />
          </ProtectedRoute>
        }
      />

      {/* Reports */}
      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <ReportList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports/create"
        element={
          <ProtectedRoute>
            <CreateReport />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;