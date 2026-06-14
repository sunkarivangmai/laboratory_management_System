import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getPatients, deletePatient } from "../../services/patientService";

const PatientList = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const data = await getPatients();
    setPatients(data.results || data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete Patient?")) return;
    await deletePatient(id);
    loadPatients();
  };

  return (
    <DashboardLayout>
      <h2>Patient List</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} style={{ textAlign: "center" }}>
                <td>{p.id}</td>
                <td>{p.username}</td>
                <td>{p.email}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>
                  <button style={{ marginRight: "10px" }}>Edit</button>
                  <button style={{ color: "red" }} onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default PatientList;
