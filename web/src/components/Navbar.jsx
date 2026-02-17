import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout, favoritesCount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path ? styles.activeLink : styles.link;

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>
          MicroMarket
        </Link>

        {user && (
          <>
            <Link to="/" style={isActive("/")}>
              Products
            </Link>

            <Link to="/wishlist" style={isActive("/wishlist")}>
                    Wishlist
                    {favoritesCount > 0 && (
                        <span style={styles.badge}>
                        {favoritesCount}
                        </span>
                    )}
                    </Link>
          </>
        )}
      </div>

      <div style={styles.right}>
        {user ? (
          <>
            <span style={styles.user}>
              {user.name}
            </span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>
              Login
            </Link>
            <Link to="/register" style={styles.link}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#111",
    color: "#fff"
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 20
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 15
  },
  logo: {
    color: "#fff",
    fontWeight: "bold",
    textDecoration: "none",
    fontSize: 18
  },
  link: {
    color: "#ccc",
    textDecoration: "none"
  },
  activeLink: {
    color: "#fff",
    textDecoration: "none",
    borderBottom: "2px solid #fff",
    paddingBottom: 3
  },
  user: {
    color: "#aaa"
  },
  badge: {
  background: "#ff4d4d",
  borderRadius: "50%",
  padding: "2px 8px",
  fontSize: 12,
  marginLeft: 6,
  color: "#fff"
},
  logoutBtn: {
    background: "#ff4d4d",
    border: "none",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer"
  }
};

export default Navbar;