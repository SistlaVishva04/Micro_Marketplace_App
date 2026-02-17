import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [favorite, setFavorite] = useState(false);

  const fetchProduct = async () => {
    const { data } = await API.get(`/products/${id}`);
    setProduct(data);
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const toggleFavorite = async () => {
    await API.post(`/products/${id}/favorite`);
    setFavorite(!favorite);
  };

  if (!product) return <p style={{ padding: 30 }}>Loading...</p>;

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <img
          src={product.image}
          alt={product.title}
          style={styles.image}
        />

        <div style={styles.details}>
          <h2>{product.title}</h2>
          <p style={styles.description}>
            {product.description}
          </p>
          <h3 style={styles.price}>₹ {product.price}</h3>

          <button
            onClick={toggleFavorite}
            style={{
              ...styles.favoriteBtn,
              background: favorite ? "#ff4d4d" : "#222"
            }}
          >
            {favorite ? "♥ Favorited" : "♡ Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "40px",
    maxWidth: "1100px",
    margin: "auto"
  },
  container: {
    display: "flex",
    gap: "50px",
    flexWrap: "wrap"
  },
  image: {
    width: "450px",
    maxWidth: "100%",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },
  details: {
    flex: 1
  },
  description: {
    margin: "20px 0",
    lineHeight: 1.6
  },
  price: {
    marginBottom: 20
  },
  favoriteBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    cursor: "pointer",
    transition: "0.2s ease"
  }
};

export default ProductDetail;