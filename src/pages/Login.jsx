import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(TaskContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      return setError("⚠️ All fields are required");
    }

    if (form.password.length > 6) {
      return setError("⚠️ Max 6 characters only");
    }

    login(form.username);
    navigate("/");
  };

  return (
    <div className="login-page">

      {/* 🌊 Background */}
      <div className="bg-animation"></div>

      {/* 🔐 Card */}
      <div className="login-container">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue</p>

          {error && <p className="error">{error}</p>}

          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit">Login</button>
        </form>
      </div>

    </div>
  );
}