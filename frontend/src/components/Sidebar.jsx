import { Link } from "react-router-dom";
const role = localStorage.getItem("role");

const Sidebar = () => {

  return (

    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        borderRight: "1px solid #ddd",
      }}
    >

      <h2>LabMS</h2>

      <ul>

        <li>
          <Link to="/">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/patients">
            Patients
          </Link>
        </li>

        <li>
          <Link to="/tests">
            Tests
          </Link>
        </li>

        <li>
          <Link to="/bookings">
            Bookings
          </Link>
        </li>

        <li>
          <Link to="/samples">
            Samples
          </Link>
        </li>

        <li>
          <Link to="/reports">
            Reports
          </Link>
        </li>
        <li>
  <Link to="/patients">
    Patients
  </Link>
</li>

<li>
  <Link to="/patients/add">
    Add Patient
  </Link>
</li>
<li>
  <Link to="/tests">
    Tests
  </Link>
</li>

<li>
  <Link to="/tests/add">
    Add Test
  </Link>
</li>
<li>
 <Link to="/bookings">
  Bookings
 </Link>
</li>

<li>
 <Link to="/bookings/add">
  New Booking
 </Link>
</li>
<li>
  <Link to="/samples">
    Samples
  </Link>
</li>

<li>
  <Link to="/reports">
    Reports
  </Link>
</li>

<li>
  <Link to="/reports/create">
    Create Report
  </Link>
</li>
{role === "ADMIN" && (
  <li>
    <Link to="/patients">
      Patients
    </Link>
  </li>
)}
{role === "TECHNICIAN" && (
  <li>
    <Link to="/samples">
      Samples
    </Link>
  </li>
)}

      </ul>

    </div>
  );
};

export default Sidebar;