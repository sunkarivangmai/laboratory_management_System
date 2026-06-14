import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  getTests,
  deleteTest
} from "../../services/testServices";

const TestList = () => {

  const [tests, setTests] =
    useState([]);

  useEffect(() => {

    loadTests();

  }, []);

  const loadTests =
  async () => {

    const data =
      await getTests();

    setTests(
      data.results || data
    );
  };

  const handleDelete =
  async (id) => {

    if (
      !window.confirm(
        "Delete Test?"
      )
    )
      return;

    await deleteTest(id);

    loadTests();
  };

  return (

    <DashboardLayout>

      <h2>
        Laboratory Tests
      </h2>

      <table border="1">

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Category</th>

            <th>Price</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {tests.map((test) => (

            <tr key={test.id}>

              <td>{test.id}</td>

              <td>{test.name}</td>

              <td>
                {test.category_name}
              </td>

              <td>
                ₹{test.price}
              </td>

              <td>

                <button>
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(
                      test.id
                    )
                  }
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
};

export default TestList;