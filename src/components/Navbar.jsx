import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.wrapper}>
      <NavLink
        to="/home"
        style={({ isActive }) => (isActive ? styles.activeTab : styles.tab)}
      >
        ❤️ Discover
      </NavLink>

      <NavLink
        to="/requests"
        style={({ isActive }) => (isActive ? styles.activeTab : styles.tab)}
      >
        💌 Requests
      </NavLink>

      <NavLink
        to="/profile"
        style={({ isActive }) => (isActive ? styles.activeTab : styles.tab)}
      >
        👤 Profile
      </NavLink>
    </div>
  );
}

const styles = {
  wrapper: {
    position: "sticky",
    bottom: 0,
    display: "flex",
    justifyContent: "space-around",
    background: "#fff",
    padding: "12px 10px",
    borderTop: "1px solid #eee",
    boxShadow: "0 -4px 15px rgba(0,0,0,0.08)",
  },
  tab: {
    textDecoration: "none",
    color: "#888",
    fontSize: "14px",
    padding: "8px 14px",
    borderRadius: "20px",
    transition: "all 0.3s",
  },
  activeTab: {
    textDecoration: "none",
    background: "#ff4d6d",
    color: "#fff",
    fontSize: "14px",
    padding: "8px 16px",
    borderRadius: "20px",
    boxShadow: "0 6px 15px rgba(255,77,109,0.4)",
  },
};

export default Navbar;
