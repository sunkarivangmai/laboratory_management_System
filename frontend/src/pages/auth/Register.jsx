import { useState } from "react";

import api from "../../api/axios";

const Register = () => {

  const [formData, setFormData] = useState({

    username: "",

    email: "",

    password: "",

    role: "PATIENT",

    phone: "",

    address: "",
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/users/register/",
        formData
      );

      alert("Registration successful");

    } catch (error) {

      alert("Registration failed");
    }
  };

  return (

    <div>

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">

          Register

        </button>

      </form>

    </div>
  );
};

export default Register;