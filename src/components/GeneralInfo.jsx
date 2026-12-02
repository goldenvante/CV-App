
import { useState } from "react";

function GeneralInfo({ data, onSave }) {
  const [isEditing, setIsEditing] = useState(true);

  const [formData, setFormData] = useState(data);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSave(formData);
    setIsEditing(false);
  }

  function handleEdit() {
    setFormData(data);
    setIsEditing(true);
  }

  return (
    <section>
      <h2>General Information</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone Number
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p>Name: {data.name}</p>
          <p>Email: {data.email}</p>
          <p>Phone: {data.phone}</p>

          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </section>
  );
}

export default GeneralInfo;

















