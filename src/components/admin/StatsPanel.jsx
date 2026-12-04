// MEMBER 5 - summary numbers at the top of the dashboard
export default function StatsPanel({ places, categories, users }) {
  const approved = places.filter((p) => (p.status ?? "approved") === "approved").length;
  const pending = places.filter((p) => p.status === "pending").length;
  const rejected = places.filter((p) => p.status === "rejected").length;

  const stats = [
    { label: "Total places", value: places.length },
    { label: "Approved", value: approved },
    { label: "Pending", value: pending, highlight: pending > 0 },
    { label: "Rejected", value: rejected },
    { label: "Categories", value: categories.length },
    { label: "Users", value: users.length },
  ];

  return (
    <div className="admin-stats">
      {stats.map((s) => (
        <div key={s.label} className={`admin-stat ${s.highlight ? "admin-stat-alert" : ""}`}>
          <span className="admin-stat-value">{s.value}</span>
          <span className="admin-stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
