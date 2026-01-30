import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, saveUser, logout } from "../utils/auth";

export default function Account() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = getUser();
    if (!storedUser) navigate("/");
    else setUser(storedUser);
  }, [navigate]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    saveUser(user);
    setIsEditing(false);
    alert("Profile updated successfully");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          Account Details
        </h2>

        {/* Name */}
        <input
          name="name"
          value={user.name}
          disabled={!isEditing}
          onChange={handleChange}
          className={`w-full p-2 sm:p-3 border rounded mb-4 
            ${!isEditing ? "bg-gray-100" : "bg-white"}
          `}
        />

        {/* Email (always read-only) */}
        <input
          value={user.email}
          disabled
          className="w-full p-2 sm:p-3 border rounded mb-4 bg-gray-100"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          value={user.password}
          disabled={!isEditing}
          onChange={handleChange}
          className={`w-full p-2 sm:p-3 border rounded mb-6 
            ${!isEditing ? "bg-gray-100" : "bg-white"}
          `}
        />

        {/* Buttons */}
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="w-full bg-blue-600 text-white py-2 sm:py-3 rounded mb-3 hover:bg-blue-700 transition"
          >
            Edit Profile
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="w-full bg-green-600 text-white py-2 sm:py-3 rounded mb-3 hover:bg-green-700 transition"
          >
            Save Changes
          </button>
        )}

        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-2 sm:py-3 rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
