import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !confirm) {
      setError("All fields are required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter valid email");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:5000/register", {
        email,
        password,
      });

      alert("Registration successful 🎉");
      navigate("/");
    } catch {
      setError("Registration failed");
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f4f4f4" }}>
      <div style={{ background: "white", padding: "30px", borderRadius: "10px", width: "300px" }}>
        
        <h2 style={{ textAlign: "center" }}>Register</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e)=>setConfirm(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />

          <button type="submit" style={{ width: "100%", padding: "10px", background: "#2ecc71", color: "white" }}>
            Register
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Already have an account? <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  );
}