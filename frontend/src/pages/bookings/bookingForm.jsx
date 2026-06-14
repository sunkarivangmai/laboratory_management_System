import {
  useEffect,
  useState
} from "react";

import {
  createBooking
} from "../../services/bookingService.js";

import {
  getPatients
} from "../../services/patientService.jsx";

import {
  getTests
} from "../../services/testServices";
const BookingForm = () => {

  const [patients,
    setPatients] =
    useState([]);

  const [tests,
    setTests] =
    useState([]);

  const [selectedTests,
    setSelectedTests] =
    useState([]);

  const [total,
    setTotal] =
    useState(0);

  const [formData,
    setFormData] =
    useState({

      patient: "",

      booking_date: "",

      appointment_time: "",

      notes: "",
    });

  useEffect(() => {

    loadData();

  }, []);

  const loadData =
  async () => {

    const patientData =
      await getPatients();

    const testData =
      await getTests();

    setPatients(
      patientData.results ||
      patientData
    );

    setTests(
      testData.results ||
      testData
    );
  };

  const handleChange =
  (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value,
    });
  };

  const handleTestSelect =
  (test) => {

    const exists =
      selectedTests.find(
        (t) =>
          t.id === test.id
      );

    if (exists)
      return;

    const updated =
      [...selectedTests,
       test];

    setSelectedTests(
      updated
    );

    calculateTotal(
      updated
    );
  };

  const calculateTotal =
  (testsList) => {

    let amount = 0;

    testsList.forEach(
      (test) => {

        amount += Number(
          test.price
        );
      }
    );

    setTotal(amount);
  };

  const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      const payload = {

        ...formData,

        tests:
        selectedTests.map(
          (t) => t.id
        ),
      };

      await createBooking(
        payload
      );

      alert(
        "Booking Created"
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div>

      <h2>
        New Booking
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <select
          name="patient"
          onChange={
            handleChange
          }
        >

          <option>
            Select Patient
          </option>

          {patients.map(
            (patient) => (

              <option
                key={
                  patient.id
                }
                value={
                  patient.id
                }
              >
                {
                  patient.username
                }
              </option>
            )
          )}

        </select>

        <br /><br />

        <input
          type="date"
          name="booking_date"
          onChange={
            handleChange
          }
        />

        <br /><br />

        <input
          type="time"
          name="appointment_time"
          onChange={
            handleChange
          }
        />

        <br /><br />

        <textarea
          name="notes"
          placeholder="Notes"
          onChange={
            handleChange
          }
        />

        <br /><br />

        <h3>
          Select Tests
        </h3>

        {tests.map(
          (test) => (

            <div
              key={test.id}
            >

              <button
                type="button"
                onClick={() =>
                  handleTestSelect(
                    test
                  )
                }
              >
                Add
              </button>

              {" "}
              {test.name}
              {" "}
              ₹{test.price}

            </div>
          )
        )}

        <hr />

        <h3>
          Selected Tests
        </h3>

        {selectedTests.map(
          (test) => (

            <div
              key={test.id}
            >
              {test.name}
            </div>
          )
        )}

        <h2>
          Total: ₹{total}
        </h2>

        <button
          type="submit"
        >
          Create Booking
        </button>

      </form>

    </div>
  );
};

export default BookingForm;