import { useState, useEffect } from "react";
import { auth } from "../firebase";
import Profile from "./Profile";
import Discover from "./Discover";
import Requests from "./Requests";

export default function Home() {
  const [activeTab, setActiveTab] = useState("discover");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
    } else {
      const currentUser = auth.currentUser;
      if (currentUser) setUserEmail(currentUser.email);
    }
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem("token");
    await auth.signOut();
    window.location.href = "/";
  };

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return <Profile />;
      case "requests":
        return <Requests />;
      case "discover":
      default:
        return <Discover />;
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2>Welcome {userEmail}</h2>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      <div style={styles.tabBar}>
        <button
          style={activeTab === "discover" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("discover")}
        >
          Discover
        </button>

        <button
          style={activeTab === "requests" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("requests")}
        >
          Requests
        </button>

        <button
          style={activeTab === "profile" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>
      </div>

      <div style={styles.tabContent}>{renderTab()}</div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    background: "#fafafa",
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  logoutButton: {
    padding: "8px 16px",
    background: "#ff4d6d",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  tabBar: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "20px",
  },
  tab: {
    padding: "10px 20px",
    background: "#eee",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  activeTab: {
    padding: "10px 20px",
    background: "#ff4d6d",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  tabContent: {
    minHeight: "300px",
  },
};
