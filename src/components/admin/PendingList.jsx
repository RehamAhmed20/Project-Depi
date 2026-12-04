// MEMBER 5 - suggested places waiting for approval
export default function PendingList({ places, categoryName, onApprove, onReject, busyId }) {
  if (places.length === 0) {
    return (
      <div className="empty-state">
        <p>No suggestions waiting for review. 🎉</p>
      </div>
    );
  }

  return (
    <ul className="admin-pending">
      {places.map((p) => (
        <li key={p.id} className="admin-pending-item">
          <div>
            <h3>{p.name}</h3>
            <p className="muted admin-small">
              {p.city} · {categoryName(p.categoryId)}
            </p>
            <p className="admin-small">{p.description}</p>
          </div>
          <div className="row-gap">
            <button
              className="btn btn-primary btn-small"
              disabled={busyId === p.id}
              onClick={() => onApprove(p)}
            >
              Approve
            </button>
            <button
              className="btn btn-danger btn-small"
              disabled={busyId === p.id}
              onClick={() => onReject(p)}
            >
              Reject
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
