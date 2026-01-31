import { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSignUp, setIsSignUp] = useState(false); // toggle between login/signup

  const handleAuth = async () => {
    try {
      if (isSignUp) {
        // First-time user → Sign Up
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        await sendEmailVerification(result.user);
        setMessage("Verification email sent! Please check your inbox.");
      } else {
        // Existing user → Login
        const result = await signInWithEmailAndPassword(auth, email, password);
        const token = await result.user.getIdToken();
        localStorage.setItem("token", token);

        const response = await fetch("http://localhost:8080/api/auth/verify", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
        });

        await response.text();
        window.location.href = "/home";
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Dudu❤️Bubu</h1>
        <p style={styles.subtitle}>Find meaningful connections</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleAuth} style={styles.button}>
          {isSignUp ? "Sign Up" : "Login"}
        </button>

        <p style={styles.toggle}>
          {isSignUp ? "Already have an account?" : "New user?"}{" "}
          <span style={styles.link} onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? "Login here" : "Sign up here"}
          </span>
        </p>

        {message && <p style={styles.error}>{message}</p>}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
  title: {
    marginBottom: "5px",
    color: "#ff4d6d",
  },
  subtitle: {
    marginBottom: "25px",
    color: "#777",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#ff4d6d",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },
  toggle: {
    marginTop: "15px",
    fontSize: "13px",
    color: "#555",
  },
  link: {
    color: "#ff4d6d",
    cursor: "pointer",
    fontWeight: "bold",
  },
  error: {
    marginTop: "15px",
    color: "red",
    fontSize: "13px",
  },
};

export default Login;
