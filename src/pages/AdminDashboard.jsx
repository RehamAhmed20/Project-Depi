// MEMBER 5 - admin dashboard (route: /admin, admin only)
import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import "../styles/admin.css";
import { getAllPlaces } from "../services/placeService";
import { deletePlace, setPlaceStatus } from "../services/adminPlaceService";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";
import { getUsers } from "../services/authService";
import StatsPanel from "../components/admin/StatsPanel";
import PlacesTable from "../components/admin/PlacesTable";
import PendingList from "../components/admin/PendingList";
import CategoryManager from "../components/admin/CategoryManager";

const TABS = ["Overview", "Places", "Pending", "Categories"];

export default function AdminDashboard() {
  const [places, setPlaces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [tab, setTab] = useState("Overview");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [p, c, u] = await Promise.all([getAllPlaces(), getCategories(), getUsers()]);
      setPlaces(p);
      setCategories(c);
      setUsers(u);
    } catch (err) {
      setError(
        err.message === "Network Error"
          ? "Could not reach the server. Run npm run server."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const categoryName = (id) =>
    categories.find((c) => String(c.id) === String(id))?.name ?? "—";

  function flash(msg) {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  }

  // Wrap an action: show error text instead of crashing
  async function run(action, successMsg) {
    setError("");
    try {
      await action();
      if (successMsg) flash(successMsg);
      return true;
    } catch (err) {
      setError(err.message === "Network Error" ? "Could not reach the server." : err.message);
      return false;
    }
  }

  async function handleDeletePlace(place) {
    if (!window.confirm(`Delete "${place.name}"? This cannot be undone.`)) return;
    setBusyId(place.id);
    const ok = await run(() => deletePlace(place.id), "Place deleted.");
    if (ok) setPlaces((list) => list.filter((p) => p.id !== place.id));
    setBusyId(null);
  }

  async function handleStatus(place, status) {
    setBusyId(place.id);
    const ok = await run(
      () => setPlaceStatus(place.id, status),
      status === "approved" ? "Place approved." : "Place rejected."
    );
    if (ok) setPlaces((list) => list.map((p) => (p.id === place.id ? { ...p, status } : p)));
    setBusyId(null);
  }

  async function handleCreateCategory(name) {
    if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      setError("That category already exists.");
      return false;
    }
    let created;
    const ok = await run(async () => {
      created = await createCategory({ name });
    }, "Category added.");
    if (ok) setCategories((list) => [...list, created]);
    return ok;
  }

  async function handleRenameCategory(id, name) {
    const ok = await run(() => updateCategory(id, { name }), "Category renamed.");
    if (ok) setCategories((list) => list.map((c) => (c.id === id ? { ...c, name } : c)));
    return ok;
  }

  async function handleDeleteCategory(cat) {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    const ok = await run(() => deleteCategory(cat.id), "Category deleted.");
    if (ok) setCategories((list) => list.filter((c) => c.id !== cat.id));
  }

  const pending = places.filter((p) => p.status === "pending");

  const visiblePlaces = places.filter((p) => {
    const status = p.status ?? "approved";
    if (statusFilter !== "all" && status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name?.toLowerCase().includes(q) ||
      p.city?.toLowerCase().includes(q) ||
      categoryName(p.categoryId).toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Loading dashboard…</span>
      </div>
    );
  }

  return (
    <div className="container page admin-page">
      <div className="section-head">
        <div>
          <h1>Admin dashboard</h1>
          <p className="muted">Manage places, suggestions and categories.</p>
        </div>
        <Link to="/admin/places/new" className="btn btn-gold">+ Add place</Link>
      </div>

      {error && (
        <div className="message message-error" role="alert">
          <p>{error}</p>
          <button className="btn btn-outline btn-small" onClick={load}>Try again</button>
        </div>
      )}
      {notice && <div className="message message-success" role="status">{notice}</div>}

      <div className="admin-tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={`admin-tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
            {t === "Pending" && pending.length > 0 && (
              <span className="admin-count">{pending.length}</span>
            )}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <>
          <StatsPanel places={places} categories={categories} users={users} />
        </>
      )}

      {tab === "Places" && (
        <section className="panel">
          <div className="admin-filters">
            <input
              type="search"
              placeholder="Search by name, city or category"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search places"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <PlacesTable
            places={visiblePlaces}
            categoryName={categoryName}
            onDelete={handleDeletePlace}
            busyId={busyId}
          />
        </section>
      )}

      {tab === "Pending" && (
        <section className="panel">
          <PendingList
            places={pending}
            categoryName={categoryName}
            busyId={busyId}
            onApprove={(p) => handleStatus(p, "approved")}
            onReject={(p) => handleStatus(p, "rejected")}
          />
        </section>
      )}

      {tab === "Categories" && (
        <section className="panel">
          <CategoryManager
            categories={categories}
            places={places}
            onCreate={handleCreateCategory}
            onRename={handleRenameCategory}
            onDelete={handleDeleteCategory}
          />
        </section>
      )}
    </div>
  );
}
