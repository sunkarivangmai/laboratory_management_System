import {
  useEffect,
  useState
} from "react";

import {
  createTest,
  getCategories
} from "../../services/testServices";

const TestForm = () => {

  const [categories,
    setCategories] =
    useState([]);

  const [formData,
    setFormData] =
    useState({

      name: "",

      category: "",

      price: "",

      description: "",

      preparation: "",
    });

  useEffect(() => {

    loadCategories();

  }, []);

  const loadCategories =
  async () => {

    const data =
      await getCategories();

    setCategories(
      data.results || data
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

  const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      await createTest(
        formData
      );

      alert(
        "Test Added"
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
        name="name"
        placeholder="Test Name"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <select
        name="category"
        onChange={
          handleChange
        }
      >

        <option value="">
          Select Category
        </option>

        {categories.map(
          (category) => (

            <option
              key={
                category.id
              }
              value={
                category.id
              }
            >
              {
                category.name
              }
            </option>
          )
        )}

      </select>

      <br /><br />

      <input
        name="price"
        placeholder="Price"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <textarea
        name="description"
        placeholder="Description"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <textarea
        name="preparation"
        placeholder="Preparation"
        onChange={
          handleChange
        }
      />

      <br /><br />

      <button
        type="submit"
      >
        Save Test
      </button>

    </form>
  );
};

export default TestForm;