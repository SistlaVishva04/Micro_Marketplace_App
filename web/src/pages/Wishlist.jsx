import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Wishlist() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const { fetchFavoritesCount } = useAuth();

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/users/me");
      setFavorites(data.favorites);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeFavorite = async (id) => {
    await API.post(`/products/${id}/favorite`);
    fetchWishlist(); // refresh list
    fetchFavoritesCount();
  };

  if (loading) return <p style={{ padding: 30 }}>Loading...</p>;

  if (favorites.length === 0)
    return <p style={{ padding: 30 }}>No items in wishlist.</p>;

  return (
    <div style={styles.wrapper}>
      <h2>Your Wishlist</h2>
      <Link to="/" style={styles.backBtn}>
        ← Back to Products
        </Link>

      <div style={styles.container}>
        {favorites.map((product) => (
          <div key={product._id} style={styles.card}>
            <img
              src={product.image}
              alt={product.title}
              style={styles.image}
            />
            <h3>{product.title}</h3>
            <p>₹ {product.price}</p>

            <div style={styles.actions}>
              <Link to={`/products/${product._id}`}>
                View
              </Link>

              <button
                onClick={() => removeFavorite(product._id)}
                style={styles.removeBtn}
              >
                Remove
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "30px 40px",
    maxWidth: "1200px",
    margin: "auto"
  },
  backBtn: {
  display: "inline-block",
  marginTop: 10,
  marginBottom: 20,
  textDecoration: "none",
  color: "#111",
  fontWeight: "bold"
},
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "25px",
    marginTop: 20
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: 180,
    objectFit: "cover",
    borderRadius: 8,
    marginBottom: 15
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  removeBtn: {
    background: "#ff4d4d",
    border: "none",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer"
  }
};

export default Wishlist;