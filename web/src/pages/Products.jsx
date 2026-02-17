import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Products() {
  const { user } = useAuth();
const { fetchFavoritesCount } = useAuth();
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(
        `/products?page=${page}&limit=5&search=${search}`
      );
      setProducts(data.products);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, search]);

  const toggleFavorite = async (id) => {
    try {
      const { data } = await API.post(`/products/${id}/favorite`);
      setFavorites(data); // backend returns updated favorites
      fetchFavoritesCount();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={{ marginBottom: 20 }}>Products</h2>

      {/* 🔍 Search */}
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
        style={styles.search}
      />

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div style={styles.container}>
          {products.map((product) => {
            const isFav = favorites.includes(product._id);

            return (
              <div
                key={product._id}
                style={styles.card}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <img
                  src={product.image}
                  alt={product.title}
                  style={styles.image}
                />

                <h3>{product.title}</h3>
                <p style={styles.price}>₹ {product.price}</p>

                <div style={styles.actions}>
                  <Link to={`/products/${product._id}`}>
                    View
                  </Link>

                  <button
                    onClick={() => toggleFavorite(product._id)}
                    style={{
                      ...styles.heart,
                      color: isFav ? "red" : "#555"
                    }}
                  >
                    ♥
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 📄 Pagination */}
      <div style={styles.pagination}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span>
          Page {page} of {pages}
        </span>

        <button
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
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
  search: {
    padding: "10px 15px",
    marginBottom: 30,
    width: 300,
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "25px"
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "0.2s ease",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: 180,
    objectFit: "cover",
    borderRadius: 8,
    marginBottom: 15
  },
  price: {
    fontWeight: "bold",
    marginBottom: 10
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  heart: {
    fontSize: 20,
    background: "none",
    border: "none",
    cursor: "pointer"
  },
  pagination: {
    marginTop: 40,
    display: "flex",
    justifyContent: "center",
    gap: 20
  }
};

export default Products;