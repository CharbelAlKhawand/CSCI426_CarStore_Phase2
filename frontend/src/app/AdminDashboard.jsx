import { useState, useEffect } from "react";
import { getCars, createCar, updateCar, deleteCar } from "../api/carApi";
import "./Dashboard.css";

const emptyCar = {
  brand: "",
  model: "",
  year: "",
  hp: "",
  price: "",
  image: "",
  description: "",
};

function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState(emptyCar);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    try {
      const response = await getCars();
      setCars(response.data);
    } catch (err) {
      setError("Failed to load cars.");
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function resetForm() {
    setForm(emptyCar);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      if (editingId !== null) {
        await updateCar(editingId, form);
      } else {
        await createCar(form);
      }

      resetForm();
      await loadCars();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save car.");
    }
  }

  function handleEdit(car) {
    setEditingId(car.id);

    setForm({
      brand: car.brand,
      model: car.model,
      year: car.year,
      hp: car.hp ?? "",
      price: car.price,
      image: car.image || "",
      description: car.description || "",
    });
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this car?")) {
      return;
    }

    try {
      await deleteCar(id);

      if (editingId === id) {
        resetForm();
      }

      await loadCars();
    } catch (err) {
      setError("Failed to delete car.");
    }
  }

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <p>Total Cars: {cars.length}</p>

      {error && <p className="auth-error">{error}</p>}

      <div className="dashboard-card">
        <h2>{editingId ? "Edit Car" : "Add Car"}</h2>

        <form className="car-form" onSubmit={handleSubmit}>
          <input
            name="brand"
            placeholder="Brand"
            value={form.brand}
            onChange={handleChange}
            required
          />

          <input
            name="model"
            placeholder="Model"
            value={form.model}
            onChange={handleChange}
            required
          />

          <input
            name="year"
            type="number"
            placeholder="Year"
            min="1"
            value={form.year}
            onChange={handleChange}
            required
          />

          <input
            name="hp"
            type="number"
            placeholder="Horsepower"
            min="1"
            value={form.hp}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            min="0.01"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <button type="submit">{editingId ? "Update Car" : "Add Car"}</button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="dashboard-card">
        <h2>Manage Cars</h2>

        <div className="table-container">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Brand</th>
                <th>Model</th>
                <th>Year</th>
                <th>HP</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {cars.map((car) => (
                <tr key={car.id}>
                  <td>{car.brand}</td>
                  <td>{car.model}</td>
                  <td>{car.year}</td>
                  <td>{car.hp}</td>
                  <td>${Number(car.price).toLocaleString()}</td>
                  <td>
                    <button onClick={() => handleEdit(car)}>Edit</button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(car.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
