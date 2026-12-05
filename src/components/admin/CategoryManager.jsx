// MEMBER 5 - add / rename / delete categories
import { useState } from "react";

export default function CategoryManager({ categories, places, onCreate, onRename, onDelete }) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const countFor = (id) => places.filter((p) => String(p.categoryId) === String(id)).length;

  async function handleAdd(e) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const ok = await onCreate(name);
    if (ok) setNewName("");
  }

  async function handleSave(id) {
    const name = editName.trim();
    if (!name) return;
    const ok = await onRename(id, name);
    if (ok) setEditingId(null);
  }

  return (
    <div>
      <form className="admin-inline-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="New category name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          aria-label="New category name"
        />
        <button className="btn btn-gold" type="submit">Add</button>
      </form>

      <ul className="admin-categories">
        {categories.map((c) => {
          const count = countFor(c.id);
          const editing = editingId === c.id;
          return (
            <li key={c.id} className="admin-category">
              {editing ? (
                <input
                  autoFocus
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSave(c.id)}
                  aria-label={`Rename ${c.name}`}
                />
              ) : (
                <span>
                  <strong>{c.name}</strong>{" "}
                  <span className="muted admin-small">({count} place{count === 1 ? "" : "s"})</span>
                </span>
              )}
              <span className="row-gap">
                {editing ? (
                  <>
                    <button className="btn btn-primary btn-small" onClick={() => handleSave(c.id)}>Save</button>
                    <button className="btn btn-outline btn-small" onClick={() => setEditingId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn btn-outline btn-small"
                      onClick={() => { setEditingId(c.id); setEditName(c.name); }}
                    >
                      Rename
                    </button>
                    <button
                      className="btn btn-danger btn-small"
                      disabled={count > 0}
                      title={count > 0 ? "Move or delete its places first" : "Delete category"}
                      onClick={() => onDelete(c)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
