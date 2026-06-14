import {
  useEffect,
  useState
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getReports,
  downloadReport
} from "../../services/reportService";

const ReportList = () => {

  const [reports, setReports] =
    useState([]);

  useEffect(() => {

    loadReports();

  }, []);

  const loadReports = async () => {

    const data = await getReports();

    setReports(data.results || data);
  };

  return (

    <DashboardLayout>

      <h2>Reports</h2>

      <table border="1">

        <thead>

          <tr>

            <th>ID</th>

            <th>Patient</th>

            <th>Doctor</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {reports.map(
            (r) => (

              <tr key={r.id}>

                <td>{r.id}</td>

                <td>
                  {r.patient_name}
                </td>

                <td>
                  {r.doctor_name}
                </td>

                <td>
                  {r.status}
                </td>

                <td>

                  <button
                    onClick={() =>
                      downloadReport(
                        r.id
                      )
                    }
                  >
                    Download PDF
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

export default ReportList;