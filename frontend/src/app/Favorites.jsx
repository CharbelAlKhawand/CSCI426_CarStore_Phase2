import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getFavorites, deleteFavorite } from "../api/favoriteApi";
import "./Favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    try {
      const response = await getFavorites();
      setFavorites(response.data);
    } catch (err) {
      setError("Failed to load favorites.");
    }
  }

  async function removeFavorite(id) {
    try {
      await deleteFavorite(id);
      setFavorites((previous) => previous.filter((car) => car.id !== id));
    } catch (err) {
      setError("Failed to remove favorite.");
    }
  }

  async function clearFavorites() {
    try {
      for (const car of favorites) {
        await deleteFavorite(car.id);
      }
    } catch (err) {
      setError("Failed to clear all favorites.");
    }

    await loadFavorites();
  }

  return (
    <div className="favorites">
      <section className="favorites-hero">
        <h1>My Favorites</h1>
        <p>Here are the cars you saved from our store.</p>
      </section>

      <section className="favorites-content">
        <h2>Saved Cars ({favorites.length})</h2>

        {error && <p>{error}</p>}

        {favorites.length === 0 ? (
          <div className="favorites-empty">
            <p>You haven't added any cars yet.</p>
            <Link to="/store" className="btn btn-primary">
              Browse Cars
            </Link>
          </div>
        ) : (
          <>
            <div className="favorites-list">
              {favorites.map((car) => (
                <div className="favorite-item" key={car.id}>
                  <img
                    src={
                      car.image?.startsWith("/")
                        ? `${import.meta.env.BASE_URL}${car.image.slice(1)}`
                        : car.image
                    }
                    alt={`${car.brand} ${car.model}`}
                  />

                  <div className="favorite-details">
                    <h3>
                      {car.brand} {car.model}
                    </h3>
                    <p>Year: {car.year}</p>
                    <p>HP: {car.hp}</p>
                    <p>Price: ${Number(car.price).toLocaleString()}</p>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFavorite(car.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button className="clear-btn" onClick={clearFavorites}>
              Clear All
            </button>
          </>
        )}
      </section>
    </div>
  );
}

export default Favorites;
