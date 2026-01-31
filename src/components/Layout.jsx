import Navbar from "../components/Navbar";
import { useState } from "react";

function Profile() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bio, setBio] = useState("");

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.avatar}>👤</div>

        <h2 style={styles.title}>My Profile</h2>

        <div style={styles.field}>
          <label style={styles.label}>Name</label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Age</label>
          <input
            type="number"
            placeholder="Your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Bio</label>
          <textarea
            placeholder="Tell something about yourself..."
            rows="3"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            style={styles.textarea}
          />
        </div>

        <button style={styles.button}>Save Profile</button>
      </div>

      <Navbar />
    </div>
  );
}

/* 🎨 Styles */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#fafafa",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: "80px",
  },
  card: {
    background: "#fff",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
    width: "360px",
  },
  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#ff4d6d",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    margin: "0 auto 20px",
  },
  title: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#ff4d6d",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "18px",
  },
  label: {
    marginBottom: "6px",
    fontWeight: "600",
    color: "#333",
  },
  input: {
    padding: "10px 15px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    outline: "none",
    transition: "all 0.2s",
  },
  textarea: {
    padding: "10px 15px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    outline: "none",
    transition: "all 0.2s",
    resize: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    background: "#ff4d6d",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.3s, transform 0.2s",
  },
};

/* 🟢 Interactive effects using inline style */
Object.assign(styles.input, {
  ":focus": {
    borderColor: "#ff4d6d",
    boxShadow: "0 0 6px rgba(255,77,109,0.3)",
  },
});
Object.assign(styles.textarea, {
  ":focus": {
    borderColor: "#ff4d6d",
    boxShadow: "0 0 6px rgba(255,77,109,0.3)",
  },
});
Object.assign(styles.button, {
  ":hover": { background: "#ff2a55", transform: "translateY(-2px)" },
});

export default Profile;
