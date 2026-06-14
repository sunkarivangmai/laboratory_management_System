import {
  useState
} from "react";

import {
  createPatient
} from "../../services/patientService";

const PatientForm = () => {

  const [formData,
    setFormData] = useState({

    user: "",

    age: "",

    gender: "MALE",

    blood_group: "",

    emergency_contact: "",

    city: "",
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value,
    });
  };

  const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      await createPatient(
        formData
      );

      alert(
        "Patient Added"
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <form
      onSubmit={
        handleSubmit
      }
    >

      <input
        name="user"
        placeholder="User ID"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <input
        name="age"
        placeholder="Age"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <select
        name="gender"
        onChange={
          handleChange
        }
      >

        <option value="MALE">
          Male
        </option>

        <option value="FEMALE">
          Female
        </option>

      </select>

      <br /><br />

      <input
        name="blood_group"
        placeholder="Blood Group"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <input
        name="city"
        placeholder="City"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <button type="submit">

        Save

      </button>

    </form>
  );
};

export default PatientForm;