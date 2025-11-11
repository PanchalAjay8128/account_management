import { useEffect, useState } from "react";
import { getUserProfile, updateUserProfile } from "../api/api";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getUserProfile();
        setUser({ ...res.data, password: "" }); // reset password field
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    })();
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await updateUserProfile(user);
      alert("Profile updated successfully!");
      setEditing(false);
      setUser({ ...user, password: "" }); // clear password field
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>

        <div className="profile-group">
          <label>Name</label>
          <input
            name="name"
            value={user.name}
            disabled={!editing}
            onChange={handleChange}
          />
        </div>

        <div className="profile-group">
          <label>Email</label>
          <input
            name="email"
            value={user.email}
            disabled={!editing}
            onChange={handleChange}
          />
        </div>

        {editing && (
          <div className="profile-group">
            <label>New Password (optional)</label>
            <input
              type="password"
              name="password"
              placeholder="Enter new password"
              value={user.password}
              onChange={handleChange}
            />
          </div>
        )}

        {editing ? (
          <button className="btn-primary" onClick={handleSave}>
            Save Changes
          </button>
        ) : (
          <button className="btn-primary" onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}
