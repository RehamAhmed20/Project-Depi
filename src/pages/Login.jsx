
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email, password);

      navigate(location.state?.from || "/", {
        replace: true,
      });
    } catch (err) {
      setError(
        err.message === "Network Error"
          ? "Could not reach the server. Run npm run server."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome back</h1>

        <p className="muted">
          Log in to save places and write reviews.
        </p>

        {error && (
          <p className="message message-error" role="alert">
            {error}
          </p>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>

        <button
          className="btn btn-primary btn-block"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log in"}
        </button>

        <div className="demo-box">
          <strong>Demo accounts</strong>

          <button
            type="button"
            onClick={() => {
              setEmail("admin@hiddengems.com");
              setPassword("admin123");
            }}
          >
            Fill admin
          </button>

          <button
            type="button"
            onClick={() => {
              setEmail("user@hiddengems.com");
              setPassword("user123");
            }}
          >
            Fill user
          </button>

          <small>
            Demo credentials only. Client-side login is not secure
            and must not be used in production.
          </small>
        </div>

        <p className="auth-switch">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
