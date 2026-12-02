// MEMBER 1
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");

    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message === "Network Error" ? "Could not reach the server. Run npm run server." : err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create your account</h1>
        <p className="muted">Save favorites, review places and suggest your own finds.</p>
        {error && <p className="message message-error" role="alert">{error}</p>}

        <label>Full name
          <input name="name" value={form.name} onChange={handleChange} required autoComplete="name" />
        </label>
        <label>Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" />
        </label>
        <label>Password
          <input type="password" name="password" value={form.password} onChange={handleChange} required autoComplete="new-password" />
        </label>
        <label>Confirm password
          <input type="password" name="confirm" value={form.confirm} onChange={handleChange} required autoComplete="new-password" />
        </label>
        <button className="btn btn-primary btn-block" disabled={loading}>{loading ? "Creating..." : "Create account"}</button>
        <small className="muted">Demo project: passwords are stored as plain text in db.json. Do not reuse a real password.</small>
        <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
