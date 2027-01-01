import { useNavigate } from "react-router-dom";
import { addFavorite } from "../api/favoriteApi";
import "./Cards.css";

function Cards({ car }) {
  const navigate = useNavigate();

  async function handleAddToFavorites() {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    try {
      await addFavorite(car.id);
      alert("Added to favorites!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to add favorite.");
    }
  }

  return (
    <div className="car-card">
      <img
        src={
          car.image?.startsWith("/")
            ? `${import.meta.env.BASE_URL}${car.image.slice(1)}`
            : car.image
        }
        alt={`${car.brand} ${car.model}`}
      />

      <div className="car-details">
        <h3>
          {car.brand} {car.model}
        </h3>

        <p>
          <strong>Type:</strong> {car.brand}
        </p>
        <p>
          <strong>Model:</strong> {car.model}
        </p>
        <p>
          <strong>Year:</strong> {car.year}
        </p>
        <p>
          <strong>HP:</strong> {car.hp}
        </p>
        <p>
          <strong>Price:</strong> ${Number(car.price).toLocaleString()}
        </p>

        <div className="car-buttons">
          <button className="btn btn-secondary" onClick={handleAddToFavorites}>
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
