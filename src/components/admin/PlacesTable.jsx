// MEMBER 5 - table of all places with edit / delete
import { Link } from "react-router-dom";

export default function PlacesTable({ places, categoryName, onDelete, busyId }) {
  if (places.length === 0) {
    return (
      <div className="empty-state">
        <p>No places match your search.</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>City</th>
            <th>Category</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {places.map((p) => {
            const status = p.status ?? "approved";
            return (
              <tr key={p.id}>
                <td data-label="Name"><strong>{p.name}</strong></td>
                <td data-label="City">{p.city}</td>
                <td data-label="Category">{categoryName(p.categoryId)}</td>
                <td data-label="Status">
                  <span className={`badge status-${status}`}>{status}</span>
                </td>
                <td className="admin-actions">
                  <Link to={`/admin/places/${p.id}/edit`} className="btn btn-outline btn-small">
                    Edit
                  </Link>
                  <button
                    className="btn btn-danger btn-small"
                    disabled={busyId === p.id}
                    onClick={() => onDelete(p)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
