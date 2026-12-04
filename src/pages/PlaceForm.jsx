// MEMBER 5 - add / edit a place (routes: /admin/places/new, /admin/places/:id/edit)
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../styles/admin.css";
import { createPlace, getPlaceById, updatePlace } from "../services/adminPlaceService";
import { getCategories } from "../services/categoryService";

const EMPTY = {
  name: "",
  city: "",
  address: "",
  categoryId: "",
  description: "",
  imagesText: "", // one image URL per line
  latitude: "",
  longitude: "",
};

export default function PlaceForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const cats = await getCategories();
        if (cancelled) return;
        setCategories(cats);
        if (isEdit) {
          const p = await getPlaceById(id);
          if (cancelled) return;
          setForm({
            name: p.name ?? "",
            city: p.city ?? "",
            address: p.address ?? "",
            categoryId: String(p.categoryId ?? ""),
            description: p.description ?? "",
            imagesText: (p.images ?? []).join("\n"),
            latitude: p.latitude ?? "",
            longitude: p.longitude ?? "",
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.status === 404
              ? "This place does not exist."
              : err.message === "Network Error"
              ? "Could not reach the server. Run npm run server."
              : err.message
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [id, isEdit]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const lat = form.latitude === "" ? null : Number(form.latitude);
    const lng = form.longitude === "" ? null : Number(form.longitude);
    if ((lat !== null && (Number.isNaN(lat) || lat < -90 || lat > 90)) ||
        (lng !== null && (Number.isNaN(lng) || lng < -180 || lng > 180))) {
      setError("Latitude must be between -90 and 90, longitude between -180 and 180.");
      return;
    }

    const data = {
      name: form.name.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      categoryId: form.categoryId,
      description: form.description.trim(),
      images: form.imagesText.split("\n").map((s) => s.trim()).filter(Boolean),
      latitude: lat,
      longitude: lng,
    };

    setSaving(true);
    try {
      if (isEdit) {
        await updatePlace(id, data);
      } else {
        await createPlace({ ...data, status: "pending", rating: null, reviewCount: 0 });
      }
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message === "Network Error" ? "Could not reach the server." : err.message);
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
      <Link to="/admin" className="muted">← Back to dashboard</Link>
      <h1>{isEdit ? "Edit place" : "Add a place"}</h1>

      {error && <p className="message message-error" role="alert">{error}</p>}

      <form className="panel form-stack" onSubmit={handleSubmit}>
        <label>
          Name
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
          Image URLs (one per line)
          <textarea rows={3} value={form.imagesText} onChange={set("imagesText")} />
        </label>

        <div className="form-row">
          <label>
            Latitude
            <input type="number" step="any" value={form.latitude} onChange={set("latitude")} />
          </label>
          <label>
            Longitude
            <input type="number" step="any" value={form.longitude} onChange={set("longitude")} />
          </label>
        </div>

        <div className="row-gap">
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Save changes" : "Add place"}
          </button>
          <Link to="/admin" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
