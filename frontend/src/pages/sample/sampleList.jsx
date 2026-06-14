import {
  useEffect,
  useState
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getSamples,
  updateSample
} from "../../services/sampleService";

const SampleList = () => {

  const [samples, setSamples] =
    useState([]);

  useEffect(() => {

    loadSamples();

  }, []);

  const loadSamples = async () => {

    const data = await getSamples();

    setSamples(data.results || data);
  };

  const changeStatus = async (
    id,
    status
  ) => {

    await updateSample(id, {
      status,
    });

    loadSamples();
  };

  return (

    <DashboardLayout>

      <h2>Samples</h2>

      <table border="1">

        <thead>

          <tr>

            <th>Sample ID</th>

            <th>Type</th>

            <th>Status</th>

            <th>Collected By</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {samples.map(
            (s) => (

              <tr key={s.id}>

                <td>
                  {s.sample_id}
                </td>

                <td>
                  {s.sample_type}
                </td>

                <td>
                  {s.status}
                </td>

                <td>
                  {s.collected_by}
                </td>

                <td>

                  <button
                    onClick={() =>
                      changeStatus(
                        s.id,
                        "RECEIVED"
                      )
                    }
                  >
                    Received
                  </button>

                  <button
                    onClick={() =>
                      changeStatus(
                        s.id,
                        "TESTING"
                      )
                    }
                  >
                    Testing
                  </button>

                  <button
                    onClick={() =>
                      changeStatus(
                        s.id,
                        "COMPLETED"
                      )
                    }
                  >
                    Completed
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

export default SampleList;