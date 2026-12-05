// MEMBER 5 - user suggests a place (route: /suggest-place, login required)
// The user does NOT choose a status. The place is saved as "pending"
// and the admin approves or rejects it from /admin.
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/admin.css";
import { getCategories } from "../services/categoryService";
import { getMySubmissions, submitPlace } from "../services/submissionService";

const EMPTY = {
  name: "",
  city: "",
  address: "",
  categoryId: "",
  description: "",
  imagesText: "",
  latitude: "",
  longitude: "",
};

const statusLabel = {
  approved: "Accepted",
  pending: "Pending",
  rejected: "Rejected",
};

export default function SuggestPlace() {
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [mine, setMine] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = useCallback(async () => {
    try {
      const [cats, places] = await Promise.all([getCategories(), getMySubmissions(user.id)]);
      setCategories(cats);
      setMine(places);
    } catch (err) {
      setError(
        err.message === "Network Error"
          ? "Could not reach the server. Run npm run server."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    load();
  }, [load]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const count = (status) => mine.filter((p) => p.status === status).length;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const lat = form.latitude === "" ? null : Number(form.latitude);
    const lng = form.longitude === "" ? null : Number(form.longitude);
    if (
      (lat !== null && (Number.isNaN(lat) || lat < -90 || lat > 90)) ||
      (lng !== null && (Number.isNaN(lng) || lng < -180 || lng > 180))
    ) {
      setError("Latitude must be between -90 and 90, longitude between -180 and 180.");
      return;
    }

    setSaving(true);
    try {
      await submitPlace(
        {
          name: form.name.trim(),
          city: form.city.trim(),
          address: form.address.trim(),
          categoryId: form.categoryId,
          description: form.description.trim(),
          images: form.imagesText.split("\n").map((s) => s.trim()).filter(Boolean),
          latitude: lat,
          longitude: lng,
        },
        user.id
      );
      setForm(EMPTY);
      setSuccess("Thanks! Your place was sent and is waiting for admin review.");
      await load();
    } catch (err) {
      setError(err.message === "Network Error" ? "Could not reach the server." : err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Loading…</span>
      </div>
    );
  }

  return (
    <div className="container page narrow admin-page">
      <h1>Suggest a place</h1>
      <p className="muted">
        Know a hidden gem? Send it to us. It will appear on the site after an admin approves it.
      </p>

      <div className="admin-stats">
        <div className="admin-stat">
          <span className="admin-stat-value">{count("approved")}</span>
          <span className="admin-stat-label">Accepted</span>
        </div>
        <div className="admin-stat admin-stat-alert">
          <span className="admin-stat-value">{count("pending")}</span>
          <span className="admin-stat-label">Pending</span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat-value">{count("rejected")}</span>
          <span className="admin-stat-label">Rejected</span>
        </div>
      </div>

      {error && <p className="message message-error" role="alert">{error}</p>}
      {success && <p className="message message-success" role="status">{success}</p>}

      <form className="panel form-stack" onSubmit={handleSubmit}>
        <label>
          Place name
          <input required value={form.name} onChange={set("name")} />
        </label>

        <div className="form-row">
          <label>
            City
            <input required value={form.city} onChange={set("city")} />
          </label>
          <label>
            Category
            <select required value={form.categoryId} onChange={set("categoryId")}>
              <option value="">Choose…</option>
              {categories.map((c) => (
                <option key={c.id} value={String(c.id)}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Address
          <input value={form.address} onChange={set("address")} />
        </label>

        <label>
          Description
          <textarea required rows={4} value={form.description} onChange={set("description")} />
        </label>

        <label>
          Image URLs (one per line, optional)
          <textarea rows={3} value={form.imagesText} onChange={set("imagesText")} />
        </label>

        <div className="form-row">
          <label>
            Latitude (optional)
            <input type="number" step="any" value={form.latitude} onChange={set("latitude")} />
          </label>
          <label>
            Longitude (optional)
            <input type="number" step="any" value={form.longitude} onChange={set("longitude")} />
          </label>
        </div>

        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving ? "Sending…" : "Send for review"}
        </button>
      </form>

      <h2 style={{ marginTop: "2rem" }}>My suggestions</h2>
      {mine.length === 0 ? (
        <div className="empty-state"><p>You haven't suggested any place yet.</p></div>
      ) : (
        <ul className="admin-pending">
          {mine.map((p) => (
            <li key={p.id} className="admin-pending-item">
              <div>
                <h3>{p.name}</h3>
                <p className="muted admin-small">{p.city}</p>
              </div>
              <span className={`badge status-${p.status}`}>{statusLabel[p.status] ?? p.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
