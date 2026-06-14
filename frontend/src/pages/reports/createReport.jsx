import {
  useState
} from "react";

import {
  createReport
} from "../../services/reportService";

const CreateReport = () => {

  const [formData, setFormData] =
    useState({

    booking: "",

    technician_name: "",

    doctor_name: "",

    remarks: "",

    results: [],
  });

  const addResult = () => {

    setFormData({

      ...formData,

      results: [

        ...formData.results,

        {
          parameter_name: "",
          result_value: "",
          normal_range: "",
          unit: "",
        },
      ],
    });
  };

  const handleChange = (
    index,
    field,
    value
  ) => {

    const updated =
      [...formData.results];

    updated[index][field] =
      value;

    setFormData({

      ...formData,

      results: updated,
    });
  };

  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    await createReport(formData);

    alert("Report Created");
  };

  return (

    <form onSubmit={handleSubmit}>

      <input
        placeholder="Booking ID"
        onChange={(e) =>
          setFormData({
            ...formData,
            booking:
              e.target.value,
          })
        }
      />

      <input
        placeholder="Technician Name"
        onChange={(e) =>
          setFormData({
            ...formData,
            technician_name:
              e.target.value,
          })
        }
      />

      <input
        placeholder="Doctor Name"
        onChange={(e) =>
          setFormData({
            ...formData,
            doctor_name:
              e.target.value,
          })
        }
      />

      <textarea
        placeholder="Remarks"
        onChange={(e) =>
          setFormData({
            ...formData,
            remarks:
              e.target.value,
          })
        }
      />

      <h3>Test Results</h3>

      {formData.results.map(
        (r, i) => (
          <div key={i}>

            <input
              placeholder="Parameter"
              onChange={(e) =>
                handleChange(
                  i,
                  "parameter_name",
                  e.target.value
                )
              }
            />

            <input
              placeholder="Value"
              onChange={(e) =>
                handleChange(
                  i,
                  "result_value",
                  e.target.value
                )
              }
            />

            <input
              placeholder="Normal Range"
              onChange={(e) =>
                handleChange(
                  i,
                  "normal_range",
                  e.target.value
                )
              }
            />

            <input
              placeholder="Unit"
              onChange={(e) =>
                handleChange(
                  i,
                  "unit",
                  e.target.value
                )
              }
            />

          </div>
        )
      )}

      <button
        type="button"
        onClick={addResult}
      >
        Add Result
      </button>

      <br /><br />

      <button type="submit">
        Submit Report
      </button>

    </form>
  );
};

export default CreateReport;