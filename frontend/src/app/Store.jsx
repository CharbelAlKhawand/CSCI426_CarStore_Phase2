import { useState, useEffect } from "react";
import Cards from "../components/Cards";
import { getCars } from "../api/carApi";
import "./Store.css";

function Store() {
  const [cars, setCars] = useState([]);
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

  return (
    <div className="store">
      <section className="store-hero">
        <h1>Our Cars</h1>
        <p>Take a look at the cars we have available.</p>
      </section>

      <section className="store-content">
        <h2>Available Cars</h2>

        {error && <p>{error}</p>}

        <div className="cars-grid">
          {cars.map((car) => (
            <Cards key={car.id} car={car} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Store;
