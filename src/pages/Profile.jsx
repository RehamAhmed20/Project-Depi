// // MEMBER 1 - صفحة البروفايل: عرض بيانات اليوزر وتعديل الاسم والباسورد.
// import { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { getUser } from "../services/authService";

// export default function Profile() {
//   const { user, updateProfile } = useAuth();
//   const [name, setName] = useState(user.name);
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [message, setMessage] = useState({ type: "", text: "" });
//   const [saving, setSaving] = useState(false);

//   async function handleSubmit(event) {
//     event.preventDefault();
//     setMessage({ type: "", text: "" });

//     if (!name.trim()) {
//       return setMessage({ type: "error", text: "Name cannot be empty." });
//     }

//     // التغييرات اللي هنبعتها للسيرفر
//     const changes = { name: name.trim() };

//     // لو كتبت باسورد جديد: لازم نتأكد من الباسورد الحالي الأول
//     if (newPassword) {
//       if (newPassword.length < 6) {
//         return setMessage({ type: "error", text: "New password must be at least 6 characters." });
//       }
//       try {
//         const fresh = await getUser(user.id); // بنجيب بياناتك من السيرفر لأن الجلسة مش محفوظ فيها الباسورد
//         if (fresh.password !== currentPassword) {
//           return setMessage({ type: "error", text: "Current password is wrong." });
//         }
//         changes.password = newPassword;
//       } catch {
//         return setMessage({ type: "error", text: "Could not reach the server." });
//       }
//     }

//     setSaving(true);
//     try {
//       await updateProfile(changes);
//       setCurrentPassword("");
//       setNewPassword("");
//       setMessage({ type: "success", text: "Profile updated." });
//     } catch {
//       setMessage({ type: "error", text: "Could not save changes. Is JSON Server running?" });
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <div className="container page narrow">
//       <section className="panel">
//         <h1>Your profile</h1>
//         <p className="muted">
//           {user.email} · {user.role === "admin" ? "Administrator" : "Member"}
//         </p>

//         <form onSubmit={handleSubmit} className="form-stack">
//           {message.text && <p className={`message message-${message.type}`}>{message.text}</p>}

//           <label>Name
//             <input value={name} onChange={(e) => setName(e.target.value)} required />
//           </label>
//           <label>Current password (only to change it)
//             <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} autoComplete="current-password" />
//           </label>
//           <label>New password
//             <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} autoComplete="new-password" />
//           </label>

//           <button className="btn btn-primary" disabled={saving}>
//             {saving ? "Saving..." : "Save changes"}
//           </button>
//         </form>
//       </section>
//     </div>
//   );
// }


// MEMBER 1 - صفحة البروفايل: عرض بيانات اليوزر وتعديل الاسم والباسورد.
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUser } from "../services/authService";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user?.name]);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage({ type: "", text: "" });

    const trimmedName = name.trim();
    if (!trimmedName) {
      return setMessage({ type: "error", text: "Name cannot be empty." });
    }

    const changes = { name: trimmedName };
    const wantsPasswordChange = Boolean(currentPassword || newPassword);

    if (wantsPasswordChange) {
      if (!currentPassword) {
        return setMessage({
          type: "error",
          text: "Please enter your current password.",
        });
      }

      if (!newPassword || newPassword.length < 6) {
        return setMessage({
          type: "error",
          text: "New password must be at least 6 characters.",
        });
      }

      try {
        // بنجيب بيانات المستخدم من السيرفر لأن الجلسة لا تحتفظ بالباسورد
        const fresh = await getUser(user.id);
        if (fresh.password !== currentPassword) {
          return setMessage({
            type: "error",
            text: "Current password is wrong.",
          });
        }
        changes.password = newPassword;
      } catch {
        return setMessage({
          type: "error",
          text: "Could not reach the server.",
        });
      }
    }

    setSaving(true);
    try {
      await updateProfile(changes);
      setCurrentPassword("");
      setNewPassword("");
      setMessage({ type: "success", text: "Profile updated." });
    } catch {
      setMessage({
        type: "error",
        text: "Could not save changes. Is JSON Server running?",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container page narrow">
      <section className="panel">
        <h1>Your profile</h1>
        <p className="muted">
          {user.email} · {user.role === "admin" ? "Administrator" : "Member"}
        </p>

        <form onSubmit={handleSubmit} className="form-stack">
          {message.text && (
            <p className={`message message-${message.type}`}>{message.text}</p>
          )}

          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Current password (only to change it)
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>
          <label>
            New password
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
            />
          </label>

          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </section>
    </div>
  );
}